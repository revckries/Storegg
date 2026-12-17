export type PrizeTier = "gold" | "silver" | "bronze";

export interface Prize {
  tier: PrizeTier;
  name: string;
  value: number;
  weight: number;
}

export interface CrackEggResult {
  prize: Prize;
  nextBalance: number;
  nextTokensLeft: number;
}
