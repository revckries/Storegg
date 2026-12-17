import React from "react";
import { Image, StyleSheet, Text, View, type ImageSourcePropType } from "react-native";
import { PRIZES } from "@/src/backend/services/minigameService";
import type { PrizeTier } from "@/src/backend/types";
import { APP_ASSETS } from "@/src/constants/assets";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";

const PRIZE_IMAGES: Record<PrizeTier, ImageSourcePropType> = {
  gold: APP_ASSETS.goldCoin,
  silver: APP_ASSETS.silverCoin,
  bronze: APP_ASSETS.bronzeCoin,
};

export function PrizeLegend() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Possible Rewards</Text>
      <View style={styles.row}>
        {PRIZES.map((prize) => (
          <View key={prize.tier} style={styles.item}>
            <Image source={PRIZE_IMAGES[prize.tier]} style={styles.coin} />
            <Text numberOfLines={1} style={styles.name}>
              {prize.name}
            </Text>
            <Text style={styles.value}>+{prize.value} Coins</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  heading: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    marginBottom: SPACING.md,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  item: {
    flex: 1,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xs,
    alignItems: "center",
  },
  coin: {
    width: 34,
    height: 34,
    resizeMode: "contain",
    marginBottom: 6,
  },
  name: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  value: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.accentDark,
  },
});
