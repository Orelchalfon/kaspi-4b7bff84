import { describe, expect, it } from "vitest";
import { settledSeconds } from "../src/lib/tutor-usage";

const HOUR = 60 * 60 * 1000;

describe("settledSeconds", () => {
  it("bills a finished call by its duration", () => {
    expect(settledSeconds(200, { status: "done", metadata: { call_duration_secs: 95 } }, 0)).toBe(
      95,
    );
  });
  it("keeps the reservation while the call may still be running", () => {
    expect(settledSeconds(200, { status: "in-progress" }, 2 * HOUR)).toBeNull();
    expect(settledSeconds(500, null, 2 * HOUR)).toBeNull();
    expect(settledSeconds(200, { status: "done" }, 2 * HOUR)).toBeNull();
  });
  it("releases an unused token only after an hour", () => {
    expect(settledSeconds(404, null, 1000)).toBeNull();
    expect(settledSeconds(404, null, 2 * HOUR)).toBe(0);
    expect(settledSeconds(200, { status: "initiated" }, 2 * HOUR)).toBe(0);
  });
});
