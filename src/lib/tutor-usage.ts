// Mirrored in kasp-mobile/supabase/functions/_shared/tutor-quota.ts.
const UNUSED_AFTER_MS = 60 * 60 * 1000;

export interface ConversationRecord {
  status?: string;
  metadata?: { call_duration_secs?: number };
}

/** Seconds to bill for a reserved call, or null while unknown (the reservation keeps counting). */
export function settledSeconds(
  httpStatus: number,
  record: ConversationRecord | null,
  ageMs: number,
): number | null {
  if (record?.status === "done" || record?.status === "failed") {
    const secs = record.metadata?.call_duration_secs;
    return secs === undefined ? null : Math.ceil(secs);
  }
  // shortcut: a token first used more than an hour after minting is billed 0; recheck
  // released rows if ElevenLabs tokens turn out to live that long.
  const neverStarted = httpStatus === 404 || record?.status === "initiated";
  return neverStarted && ageMs > UNUSED_AFTER_MS ? 0 : null;
}
