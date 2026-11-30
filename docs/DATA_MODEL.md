# Data model

Supplement: slug,name,aliases,category,summary,mechanism,evidenceGrade,dose,timing,forms,cautions,safetyFlags,interactions,ruleSlugs,citations,provenance,snapshotDate,lastReviewed,goals,cofactors,priority.

Protocol: id,account_ref,name,items,createdAt,updatedAt.
ProtocolItem: slug,doseAmount,doseUnit,form,slot,note.
AdherenceEntry: id,account_ref,protocol_id,date,slot,slug,taken,note.
OutcomeNote: id,account_ref,protocol_id,date,feeling,note.

account_ref on every account-scoped record.
