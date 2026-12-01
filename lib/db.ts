import type { AdherenceEntry, OutcomeNote, Protocol } from "./types";

// Persistence abstraction. account_ref scopes every read and write.
// Default: in-memory deterministic demo store (honestly labelled). Optional Postgres when DATABASE_URL is set.

export interface Store {
  listProtocols(accountRef: string): Promise<Protocol[]>;
  getProtocol(accountRef: string, id: string): Promise<Protocol | undefined>;
  createProtocol(accountRef: string, name: string, items: Protocol["items"]): Promise<Protocol>;
  updateProtocol(
    accountRef: string,
    id: string,
    patch: Partial<Pick<Protocol, "name" | "items">>,
  ): Promise<Protocol | undefined>;
  deleteProtocol(accountRef: string, id: string): Promise<boolean>;
  listAdherence(accountRef: string, protocolId?: string): Promise<AdherenceEntry[]>;
  addAdherence(accountRef: string, entry: Omit<AdherenceEntry, "id" | "accountRef">): Promise<AdherenceEntry>;
  listOutcomes(accountRef: string, protocolId?: string): Promise<OutcomeNote[]>;
  addOutcome(accountRef: string, note: Omit<OutcomeNote, "id" | "accountRef">): Promise<OutcomeNote>;
  kind: "memory" | "postgres";
}

let idCounter = 0;
function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter.toString(36)}`;
}

class MemoryStore implements Store {
  kind = "memory" as const;
  private protocols: Protocol[] = [];
  private adherence: AdherenceEntry[] = [];
  private outcomes: OutcomeNote[] = [];

  async listProtocols(accountRef: string) {
    return this.protocols.filter((p) => p.accountRef === accountRef);
  }
  async getProtocol(accountRef: string, id: string) {
    return this.protocols.find((p) => p.accountRef === accountRef && p.id === id);
  }
  async createProtocol(accountRef: string, name: string, items: Protocol["items"]) {
    const now = new Date().toISOString();
    const p: Protocol = { id: nextId("proto"), accountRef, name, items, createdAt: now, updatedAt: now };
    this.protocols.push(p);
    return p;
  }
  async updateProtocol(accountRef: string, id: string, patch: Partial<Pick<Protocol, "name" | "items">>) {
    const p = await this.getProtocol(accountRef, id);
    if (!p) return undefined;
    if (patch.name != null) p.name = patch.name;
    if (patch.items != null) p.items = patch.items;
    p.updatedAt = new Date().toISOString();
    return p;
  }
  async deleteProtocol(accountRef: string, id: string) {
    const before = this.protocols.length;
    this.protocols = this.protocols.filter((p) => !(p.accountRef === accountRef && p.id === id));
    return this.protocols.length !== before;
  }
  async listAdherence(accountRef: string, protocolId?: string) {
    return this.adherence.filter(
      (a) => a.accountRef === accountRef && (protocolId ? a.protocolId === protocolId : true),
    );
  }
  async addAdherence(accountRef: string, entry: Omit<AdherenceEntry, "id" | "accountRef">) {
    const e: AdherenceEntry = { id: nextId("adh"), accountRef, ...entry };
    this.adherence.push(e);
    return e;
  }
  async listOutcomes(accountRef: string, protocolId?: string) {
    return this.outcomes.filter(
      (o) => o.accountRef === accountRef && (protocolId ? o.protocolId === protocolId : true),
    );
  }
  async addOutcome(accountRef: string, note: Omit<OutcomeNote, "id" | "accountRef">) {
    const o: OutcomeNote = { id: nextId("out"), accountRef, ...note };
    this.outcomes.push(o);
    return o;
  }
}

// Optional Postgres store. Wired only when DATABASE_URL is present; otherwise memory.
async function makePostgres(): Promise<Store | null> {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  try {
    const { Pool } = await import("pg");
    const pool = new Pool({ connectionString: url });
    // Minimal DDL guarded; setup route also applies migrations with a server-side token.
    await pool.query(`
      CREATE TABLE IF NOT EXISTS protocols (
        id TEXT PRIMARY KEY, account_ref TEXT NOT NULL, name TEXT NOT NULL,
        items JSONB NOT NULL DEFAULT '[]', created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
      CREATE TABLE IF NOT EXISTS adherence_entries (
        id TEXT PRIMARY KEY, account_ref TEXT NOT NULL, protocol_id TEXT NOT NULL, date TEXT NOT NULL,
        slot TEXT NOT NULL, slug TEXT NOT NULL, taken BOOLEAN NOT NULL, note TEXT NOT NULL DEFAULT ''
      );
      CREATE TABLE IF NOT EXISTS outcome_notes (
        id TEXT PRIMARY KEY, account_ref TEXT NOT NULL, protocol_id TEXT NOT NULL, date TEXT NOT NULL,
        feeling TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT ''
      );
    `);
    return new PostgresStore(pool);
  } catch {
    return null;
  }
}

class PostgresStore implements Store {
  kind = "postgres" as const;
  constructor(
    private pool: { query: (q: string, p?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }> },
  ) {}

  async listProtocols(accountRef: string) {
    const r = await this.pool.query("SELECT * FROM protocols WHERE account_ref=$1 ORDER BY created_at", [
      accountRef,
    ]);
    return r.rows.map(rowToProtocol);
  }
  async getProtocol(accountRef: string, id: string) {
    const r = await this.pool.query("SELECT * FROM protocols WHERE account_ref=$1 AND id=$2", [
      accountRef,
      id,
    ]);
    return r.rows[0] ? rowToProtocol(r.rows[0]) : undefined;
  }
  async createProtocol(accountRef: string, name: string, items: Protocol["items"]) {
    const id = nextId("proto");
    const r = await this.pool.query(
      "INSERT INTO protocols (id, account_ref, name, items) VALUES ($1,$2,$3,$4) RETURNING *",
      [id, accountRef, name, JSON.stringify(items)],
    );
    return rowToProtocol(r.rows[0]);
  }
  async updateProtocol(accountRef: string, id: string, patch: Partial<Pick<Protocol, "name" | "items">>) {
    const cur = await this.getProtocol(accountRef, id);
    if (!cur) return undefined;
    const name = patch.name ?? cur.name;
    const items = patch.items ?? cur.items;
    const r = await this.pool.query(
      "UPDATE protocols SET name=$3, items=$4, updated_at=now() WHERE account_ref=$1 AND id=$2 RETURNING *",
      [accountRef, id, name, JSON.stringify(items)],
    );
    return r.rows[0] ? rowToProtocol(r.rows[0]) : undefined;
  }
  async deleteProtocol(accountRef: string, id: string) {
    const r = await this.pool.query("DELETE FROM protocols WHERE account_ref=$1 AND id=$2 RETURNING id", [
      accountRef,
      id,
    ]);
    return r.rows.length > 0;
  }
  async listAdherence(accountRef: string, protocolId?: string) {
    const r = protocolId
      ? await this.pool.query("SELECT * FROM adherence_entries WHERE account_ref=$1 AND protocol_id=$2", [
          accountRef,
          protocolId,
        ])
      : await this.pool.query("SELECT * FROM adherence_entries WHERE account_ref=$1", [accountRef]);
    return r.rows.map(rowToAdherence);
  }
  async addAdherence(accountRef: string, entry: Omit<AdherenceEntry, "id" | "accountRef">) {
    const id = nextId("adh");
    const r = await this.pool.query(
      "INSERT INTO adherence_entries (id, account_ref, protocol_id, date, slot, slug, taken, note) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",
      [id, accountRef, entry.protocolId, entry.date, entry.slot, entry.slug, entry.taken, entry.note],
    );
    return rowToAdherence(r.rows[0]);
  }
  async listOutcomes(accountRef: string, protocolId?: string) {
    const r = protocolId
      ? await this.pool.query("SELECT * FROM outcome_notes WHERE account_ref=$1 AND protocol_id=$2", [
          accountRef,
          protocolId,
        ])
      : await this.pool.query("SELECT * FROM outcome_notes WHERE account_ref=$1", [accountRef]);
    return r.rows.map(rowToOutcome);
  }
  async addOutcome(accountRef: string, note: Omit<OutcomeNote, "id" | "accountRef">) {
    const id = nextId("out");
    const r = await this.pool.query(
      "INSERT INTO outcome_notes (id, account_ref, protocol_id, date, feeling, note) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
      [id, accountRef, note.protocolId, note.date, note.feeling, note.note],
    );
    return rowToOutcome(r.rows[0]);
  }
}

function rowToProtocol(r: Record<string, unknown>): Protocol {
  return {
    id: String(r.id),
    accountRef: String(r.account_ref),
    name: String(r.name),
    items: (r.items as Protocol["items"]) ?? [],
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  };
}
function rowToAdherence(r: Record<string, unknown>): AdherenceEntry {
  return {
    id: String(r.id),
    accountRef: String(r.account_ref),
    protocolId: String(r.protocol_id),
    date: String(r.date),
    slot: r.slot as AdherenceEntry["slot"],
    slug: String(r.slug),
    taken: Boolean(r.taken),
    note: String(r.note ?? ""),
  };
}
function rowToOutcome(r: Record<string, unknown>): OutcomeNote {
  return {
    id: String(r.id),
    accountRef: String(r.account_ref),
    protocolId: String(r.protocol_id),
    date: String(r.date),
    feeling: String(r.feeling ?? ""),
    note: String(r.note ?? ""),
  };
}

let storePromise: Promise<Store> | null = null;
export function getStore(): Promise<Store> {
  if (!storePromise) {
    storePromise = makePostgres().then((pg) => pg ?? new MemoryStore());
  }
  return storePromise;
}

export const PERSISTENCE_NOTE = process.env.DATABASE_URL
  ? "Postgres persistence configured."
  : "Demo mode: saved protocols are in-memory on this instance and reset on cold start; no database is configured.";
