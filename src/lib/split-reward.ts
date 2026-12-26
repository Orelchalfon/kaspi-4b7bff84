/** Splits an approved reward the way the `approve_task_and_pay` RPC does: savings round down. */
export function splitReward(reward: number, savingsPct: number) {
  const savings = Math.floor((reward * savingsPct) / 100);
  return { wallet: reward - savings, savings };
}
