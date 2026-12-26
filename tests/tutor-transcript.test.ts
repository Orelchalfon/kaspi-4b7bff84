import { describe, expect, it } from "vitest";
import { finalTranscript } from "../src/server/tutor-transcript";

const turns = [
  { role: "agent" as const, message: "שלום" },
  { role: "user" as const, message: null },
  { role: "user" as const, message: "היי" },
];

describe("finalTranscript", () => {
  it("uses a finished, non-empty ElevenLabs transcript", () => {
    expect(finalTranscript({ status: "done", transcript: turns })).toEqual([
      { role: "assistant", content: "שלום" },
      { role: "user", content: "היי" },
    ]);
  });
  it("keeps the saved transcript while ElevenLabs is not done", () => {
    for (const status of ["initiated", "in-progress", "processing", "failed", undefined]) {
      expect(finalTranscript({ status, transcript: turns })).toBeNull();
    }
  });
  it("keeps the saved transcript when ElevenLabs' one is empty", () => {
    expect(finalTranscript({ status: "done", transcript: [] })).toBeNull();
    expect(finalTranscript({ status: "done" })).toBeNull();
    expect(finalTranscript({ status: "done", transcript: [turns[1]] })).toBeNull();
  });
});
