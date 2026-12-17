import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { APP_ASSETS } from "@/src/constants/assets";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";
import { formatCoins } from "@/src/frontend/utils/format";

interface CoinBadgeProps {
  balance: number;
  onPress?: () => void;
  compact?: boolean;
  showLabel?: boolean;
}

export function CoinBadge({
  balance,
  onPress,
  compact = false,
  showLabel = true,
}: CoinBadgeProps) {
  const formatted = formatCoins(balance);
  const content = (
    <View style={[styles.pill, compact && styles.pillCompact]}>
      <Image source={APP_ASSETS.goldCoin} style={styles.coinIcon} />
      <Text numberOfLines={1} style={styles.amountText}>
        {showLabel ? `${formatted} Coins` : formatted}
      </Text>
    </View>
  );

  if (!onPress) {
    return content;
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={`Coin balance ${formatted}. Tap to earn more coins.`}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.5)",
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    minHeight: 36,
  },
  pillCompact: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
    minHeight: 32,
  },
  coinIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
    marginRight: 6,
  },
  amountText: {
    color: COLORS.textOnPrimary,
    fontSize: 13,
    fontWeight: "700",
  },
});
