import { describe, expect, it } from "vitest";
import { splitReward } from "@/lib/split-reward";

describe("splitReward", () => {
  it.each([
    [10, 0, 10, 0],
    [10, 10, 9, 1],
    [10, 100, 0, 10],
    [5, 10, 5, 0], // 0.5 rounds down, so the coin stays in the wallet
    [15, 30, 11, 4],
  ])("%i coins at %i%% → wallet %i, savings %i", (reward, pct, wallet, savings) => {
    expect(splitReward(reward, pct)).toEqual({ wallet, savings });
  });

  it("moves exactly one of ten coins per 10% step (the landing demo relies on it)", () => {
    for (let pct = 0; pct <= 100; pct += 10) {
      expect(splitReward(10, pct)).toEqual({ wallet: 10 - pct / 10, savings: pct / 10 });
    }
  });
});
