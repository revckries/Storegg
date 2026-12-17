import type { ActionResult, Product, PurchasedProduct, WalletState } from "../types";

export const INITIAL_BALANCE = 500;
export const INITIAL_TOKENS = 5;
export const MAX_TOKENS = 5;

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function createInitialWalletState(): WalletState {
  return {
    balance: INITIAL_BALANCE,
    tokensLeft: INITIAL_TOKENS,
    maxTokens: MAX_TOKENS,
    purchasedProducts: [],
  };
}

export function isProductOwned(
  purchasedProducts: PurchasedProduct[],
  productId: number
): boolean {
  return purchasedProducts.some((item) => item.id === productId);
}

export function buyProduct(
  state: WalletState,
  product: Product
): ActionResult<WalletState> {
  if (isProductOwned(state.purchasedProducts, product.id)) {
    return {
      ok: false,
      error: "You already own this product.",
    };
  }

  if (state.balance < product.price) {
    const shortfall = roundCurrency(product.price - state.balance);
    return {
      ok: false,
      error: `You need ${shortfall.toFixed(2)} more coins to buy this product.`,
    };
  }

  const purchasedItem: PurchasedProduct = {
    ...product,
    purchasedAt: new Date().toISOString(),
  };

  return {
    ok: true,
    data: {
      ...state,
      balance: roundCurrency(state.balance - product.price),
      purchasedProducts: [purchasedItem, ...state.purchasedProducts],
    },
  };
}

export function sellProduct(
  state: WalletState,
  productId: number
): ActionResult<{ nextState: WalletState; soldProduct: PurchasedProduct }> {
  const soldProduct = state.purchasedProducts.find((item) => item.id === productId);
  if (!soldProduct) {
    return {
      ok: false,
      error: "Product not found in your inventory.",
    };
  }

  return {
    ok: true,
    data: {
      soldProduct,
      nextState: {
        ...state,
        balance: roundCurrency(state.balance + soldProduct.price),
        purchasedProducts: state.purchasedProducts.filter((item) => item.id !== productId),
      },
    },
  };
}

export function getPortfolioSummary(purchasedProducts: PurchasedProduct[]): {
  totalItems: number;
  totalValue: number;
} {
  const totalValue = purchasedProducts.reduce((sum, item) => sum + item.price, 0);
  return {
    totalItems: purchasedProducts.length,
    totalValue: roundCurrency(totalValue),
  };
}
