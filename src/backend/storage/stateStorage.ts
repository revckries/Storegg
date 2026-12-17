import { createDefaultProfile } from "../services/profileService";
import { createInitialWalletState } from "../services/walletService";
import type { PurchasedProduct, UserProfile, WalletState } from "../types";

const WALLET_STORAGE_KEY = "storegg.wallet.v1";
const PROFILE_STORAGE_KEY = "storegg.profile.v1";

let memoryWalletState: WalletState | null = null;
let memoryProfileState: UserProfile | null = null;

function getWebStorage(): Storage | null {
  try {
    if (
      typeof globalThis !== "undefined" &&
      "localStorage" in globalThis &&
      globalThis.localStorage
    ) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function readStoredValue<T>(
  key: string,
  validator: (value: unknown) => value is T
): T | null {
  const storage = getWebStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return validator(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStoredValue<T>(key: string, value: T): void {
  const storage = getWebStorage();
  if (!storage) return;

  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors.
  }
}

function isValidPurchasedProduct(value: unknown): value is PurchasedProduct {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "number" &&
    Number.isFinite(item.id) &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.image === "string"
  );
}

function isValidWalletState(value: unknown): value is WalletState {
  if (!value || typeof value !== "object") return false;
  const state = value as Record<string, unknown>;
  return (
    typeof state.balance === "number" &&
    Number.isFinite(state.balance) &&
    state.balance >= 0 &&
    typeof state.tokensLeft === "number" &&
    Number.isFinite(state.tokensLeft) &&
    state.tokensLeft >= 0 &&
    typeof state.maxTokens === "number" &&
    Number.isFinite(state.maxTokens) &&
    state.maxTokens > 0 &&
    Array.isArray(state.purchasedProducts) &&
    state.purchasedProducts.every(isValidPurchasedProduct)
  );
}

function isValidUserProfile(value: unknown): value is UserProfile {
  if (!value || typeof value !== "object") return false;
  const profile = value as Record<string, unknown>;
  return (
    typeof profile.name === "string" &&
    profile.name.trim().length > 0 &&
    typeof profile.username === "string" &&
    profile.username.trim().length > 0 &&
    typeof profile.email === "string" &&
    typeof profile.bio === "string" &&
    typeof profile.avatarColor === "string" &&
    typeof profile.memberSince === "string"
  );
}

export function loadWalletState(): WalletState {
  return (
    readStoredValue(WALLET_STORAGE_KEY, isValidWalletState) ??
    memoryWalletState ??
    createInitialWalletState()
  );
}

export function saveWalletState(state: WalletState): void {
  memoryWalletState = state;
  writeStoredValue(WALLET_STORAGE_KEY, state);
}

export function loadUserProfile(): UserProfile {
  return (
    readStoredValue(PROFILE_STORAGE_KEY, isValidUserProfile) ??
    memoryProfileState ??
    createDefaultProfile()
  );
}

export function saveUserProfile(profile: UserProfile): void {
  memoryProfileState = profile;
  writeStoredValue(PROFILE_STORAGE_KEY, profile);
}
