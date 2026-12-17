import type { ActionResult, Prize, WalletState } from "../types";
import { roundCurrency } from "./walletService";

export const PRIZES: readonly Prize[] = [
  { tier: "gold", name: "Gold Coin", value: 100, weight: 20 },
  { tier: "silver", name: "Silver Coin", value: 50, weight: 35 },
  { tier: "bronze", name: "Bronze Coin", value: 20, weight: 45 },
] as const;

export function drawPrize(randomFn: () => number = Math.random): Prize {
  const totalWeight = PRIZES.reduce((sum, prize) => sum + prize.weight, 0);
  const clamped = Math.min(Math.max(randomFn(), 0), 0.999999999);
  let threshold = clamped * totalWeight;

  for (const prize of PRIZES) {
    if (threshold < prize.weight) {
      return prize;
    }
    threshold -= prize.weight;
  }

  return PRIZES[PRIZES.length - 1];
}

export function crackEgg(
  state: WalletState,
  randomFn: () => number = Math.random
): ActionResult<{ nextState: WalletState; prize: Prize }> {
  if (state.tokensLeft <= 0) {
    return {
      ok: false,
      error: "You have no tokens remaining for this session.",
    };
  }

  const prize = drawPrize(randomFn);

  return {
    ok: true,
    data: {
      prize,
      nextState: {
        ...state,
        balance: roundCurrency(state.balance + prize.value),
        tokensLeft: state.tokensLeft - 1,
      },
    },
  };
}
