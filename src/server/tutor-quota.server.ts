import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { settledSeconds, type ConversationRecord } from "@/lib/tutor-usage";

const CONVERSATION_ENDPOINT = "https://api.elevenlabs.io/v1/convai/conversations";

/** Settles finished calls with ElevenLabs' duration, then reserves one call. False = out of minutes. */
export async function reserveTutorCall(
  apiKey: string,
  householdId: string,
  childId: string,
  conversationId: string,
): Promise<boolean> {
  const { data: open, error: openError } = await supabaseAdmin
    .from("tutor_usage")
    .select("conversation_id, created_at")
    .eq("household_id", householdId)
    .is("used_seconds", null)
    .gte("created_at", new Date(Date.now() - 32 * 24 * 60 * 60 * 1000).toISOString());
  if (openError) throw openError;

  await Promise.all(
    open.map(async (row) => {
      try {
        const res = await fetch(
          `${CONVERSATION_ENDPOINT}/${encodeURIComponent(row.conversation_id)}`,
          { headers: { "xi-api-key": apiKey } },
        );
        const record = res.ok ? ((await res.json()) as ConversationRecord) : null;
        const used = settledSeconds(res.status, record, Date.now() - Date.parse(row.created_at));
        if (used === null) return;
        await supabaseAdmin
          .from("tutor_usage")
          .update({ used_seconds: used })
          .eq("conversation_id", row.conversation_id);
      } catch (err) {
        console.warn("[tutor quota] could not settle a call", err); // stays reserved
      }
    }),
  );

  const { data: allowed, error } = await supabaseAdmin.rpc("reserve_tutor_call", {
    _household: householdId,
    _child: childId,
    _conversation: conversationId,
  });
  if (error) throw error;
  return allowed;
}
