import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { crackEgg as crackEggAction } from "@/src/backend/services/minigameService";
import { validateAndUpdateProfile } from "@/src/backend/services/profileService";
import {
  buyProduct as buyProductAction,
  createInitialWalletState,
  getPortfolioSummary,
  isProductOwned,
  sellProduct as sellProductAction,
} from "@/src/backend/services/walletService";
import {
  loadUserProfile,
  loadWalletState,
  saveUserProfile,
  saveWalletState,
} from "@/src/backend/storage/stateStorage";
import type {
  ActionResult,
  Prize,
  Product,
  ProfileUpdateInput,
  PurchasedProduct,
  UserProfile,
  WalletState,
} from "@/src/backend/types";

interface StoreContextValue {
  balance: number;
  tokensLeft: number;
  maxTokens: number;
  purchasedProducts: PurchasedProduct[];
  portfolioSummary: { totalItems: number; totalValue: number };
  profile: UserProfile;
  isOwned: (productId: number) => boolean;
  buyProduct: (product: Product) => ActionResult<WalletState>;
  sellProduct: (
    productId: number
  ) => ActionResult<{ nextState: WalletState; soldProduct: PurchasedProduct }>;
  crackEgg: () => ActionResult<{ nextState: WalletState; prize: Prize }>;
  updateProfile: (patch: ProfileUpdateInput) => ActionResult<UserProfile>;
  resetSession: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>(() => loadWalletState());
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile());

  useEffect(() => {
    saveWalletState(wallet);
  }, [wallet]);

  useEffect(() => {
    saveUserProfile(profile);
  }, [profile]);

  const isOwned = useCallback(
    (productId: number) => isProductOwned(wallet.purchasedProducts, productId),
    [wallet.purchasedProducts]
  );

  const buyProduct = useCallback(
    (product: Product): ActionResult<WalletState> => {
      const result = buyProductAction(wallet, product);
      if (result.ok && result.data) {
        setWallet(result.data);
      }
      return result;
    },
    [wallet]
  );

  const sellProduct = useCallback(
    (
      productId: number
    ): ActionResult<{ nextState: WalletState; soldProduct: PurchasedProduct }> => {
      const result = sellProductAction(wallet, productId);
      if (result.ok && result.data) {
        setWallet(result.data.nextState);
      }
      return result;
    },
    [wallet]
  );

  const crackEgg = useCallback((): ActionResult<{
    nextState: WalletState;
    prize: Prize;
  }> => {
    const result = crackEggAction(wallet);
    if (result.ok && result.data) {
      setWallet(result.data.nextState);
    }
    return result;
  }, [wallet]);

  const updateProfile = useCallback(
    (patch: ProfileUpdateInput): ActionResult<UserProfile> => {
      const result = validateAndUpdateProfile(profile, patch);
      if (result.ok && result.data) {
        setProfile(result.data);
      }
      return result;
    },
    [profile]
  );

  const resetSession = useCallback(() => {
    const freshWallet = createInitialWalletState();
    setWallet(freshWallet);
    saveWalletState(freshWallet);
  }, []);

  const portfolioSummary = useMemo(
    () => getPortfolioSummary(wallet.purchasedProducts),
    [wallet.purchasedProducts]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      balance: wallet.balance,
      tokensLeft: wallet.tokensLeft,
      maxTokens: wallet.maxTokens,
      purchasedProducts: wallet.purchasedProducts,
      portfolioSummary,
      profile,
      isOwned,
      buyProduct,
      sellProduct,
      crackEgg,
      updateProfile,
      resetSession,
    }),
    [
      wallet.balance,
      wallet.tokensLeft,
      wallet.maxTokens,
      wallet.purchasedProducts,
      portfolioSummary,
      profile,
      isOwned,
      buyProduct,
      sellProduct,
      crackEgg,
      updateProfile,
      resetSession,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider.");
  }
  return context;
}
