import { roundCurrency } from "@/src/backend/services/walletService";

export function formatCoins(amount: number): string {
  const rounded = roundCurrency(amount);
  if (Number.isInteger(rounded)) {
    return rounded.toLocaleString("en-US");
  }
  return rounded.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatCategoryLabel(category: string): string {
  const normalized = category.trim();
  if (!normalized || normalized.toLowerCase() === "all") {
    return "All";
  }
  return normalized
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
