import type { Product } from "./product";

export interface PurchasedProduct extends Product {
  purchasedAt: string;
}

export interface WalletState {
  balance: number;
  tokensLeft: number;
  maxTokens: number;
  purchasedProducts: PurchasedProduct[];
}

export interface ActionResult<T = void> {
  ok: boolean;
  error?: string;
  data?: T;
}
