import {
  PRIZES,
  crackEgg,
  drawPrize,
} from "@/src/backend/services/minigameService";
import { createInitialWalletState } from "@/src/backend/services/walletService";

describe("minigameService", () => {
  it("draws weighted prizes across boundaries", () => {
    expect(drawPrize(() => 0).tier).toBe("gold");
    expect(drawPrize(() => 0.19).tier).toBe("gold");
    expect(drawPrize(() => 0.2).tier).toBe("silver");
    expect(drawPrize(() => 0.54).tier).toBe("silver");
    expect(drawPrize(() => 0.55).tier).toBe("bronze");
    expect(drawPrize(() => 0.99).tier).toBe("bronze");
    expect(PRIZES).toHaveLength(3);
  });

  it("decrements tokens and adds prize coins when cracking an egg", () => {
    const initial = createInitialWalletState();
    const result = crackEgg(initial, () => 0.05);

    expect(result.ok).toBe(true);
    expect(result.data?.prize.tier).toBe("gold");
    expect(result.data?.nextState.tokensLeft).toBe(initial.tokensLeft - 1);
    expect(result.data?.nextState.balance).toBe(initial.balance + 100);
  });

  it("blocks cracking when no tokens remain", () => {
    const emptyTokensState = {
      ...createInitialWalletState(),
      tokensLeft: 0,
    };

    const result = crackEgg(emptyTokensState);
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/no tokens/i);
  });
});
