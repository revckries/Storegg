import {
  INITIAL_BALANCE,
  INITIAL_TOKENS,
  buyProduct,
  createInitialWalletState,
  getPortfolioSummary,
  isProductOwned,
  roundCurrency,
  sellProduct,
} from "@/src/backend/services/walletService";
import type { Product } from "@/src/backend/types";

const sampleProduct: Product = {
  id: 1,
  title: "Fjallraven Backpack",
  price: 109.95,
  description: "Durable everyday backpack",
  category: "men's clothing",
  image: "https://example.com/bag.png",
};

const expensiveProduct: Product = {
  id: 2,
  title: "Luxury Watch",
  price: 999.99,
  description: "Premium timepiece",
  category: "jewelery",
  image: "https://example.com/watch.png",
};

describe("walletService", () => {
  it("creates initial wallet state with expected balance and tokens", () => {
    const state = createInitialWalletState();
    expect(state.balance).toBe(INITIAL_BALANCE);
    expect(state.tokensLeft).toBe(INITIAL_TOKENS);
    expect(state.purchasedProducts).toEqual([]);
  });

  it("buys an affordable product and rounds currency accurately", () => {
    const initial = createInitialWalletState();
    const result = buyProduct(initial, sampleProduct);

    expect(result.ok).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data?.balance).toBe(390.05);
    expect(result.data?.purchasedProducts).toHaveLength(1);
    expect(isProductOwned(result.data!.purchasedProducts, sampleProduct.id)).toBe(true);
  });

  it("rejects purchasing an already owned product", () => {
    const afterBuy = buyProduct(createInitialWalletState(), sampleProduct).data!;
    const duplicate = buyProduct(afterBuy, sampleProduct);

    expect(duplicate.ok).toBe(false);
    expect(duplicate.error).toMatch(/already own/i);
  });

  it("rejects purchasing when balance is insufficient", () => {
    const initial = createInitialWalletState();
    const result = buyProduct(initial, expensiveProduct);

    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/more coins/i);
  });

  it("sells an owned product and refunds balance", () => {
    const afterBuy = buyProduct(createInitialWalletState(), sampleProduct).data!;
    const sellResult = sellProduct(afterBuy, sampleProduct.id);

    expect(sellResult.ok).toBe(true);
    expect(sellResult.data?.nextState.balance).toBe(INITIAL_BALANCE);
    expect(sellResult.data?.nextState.purchasedProducts).toHaveLength(0);
    expect(sellResult.data?.soldProduct.id).toBe(sampleProduct.id);
  });

  it("computes portfolio summary accurately", () => {
    const s1 = buyProduct(createInitialWalletState(), sampleProduct).data!;
    const secondProduct: Product = { ...sampleProduct, id: 3, price: 20.05 };
    const s2 = buyProduct(s1, secondProduct).data!;

    const summary = getPortfolioSummary(s2.purchasedProducts);
    expect(summary).toEqual({ totalItems: 2, totalValue: 130 });
    expect(roundCurrency(19.99999999999999)).toBe(20);
  });
});
