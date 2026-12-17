import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Product } from "@/src/backend/types";
import { APP_ASSETS } from "@/src/constants/assets";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { formatCategoryLabel, formatCoins } from "@/src/frontend/utils/format";

interface ProductCardProps {
  product: Product;
  viewMode: "grid" | "list";
  width?: number;
  isOwned?: boolean;
  onPress: () => void;
}

export function ProductCard({
  product,
  viewMode,
  width,
  isOwned = false,
  onPress,
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const imageSource =
    !imageError && product.image ? { uri: product.image } : APP_ASSETS.placeholder;

  const isGrid = viewMode === "grid";

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.82}
      accessibilityRole="button"
      accessibilityLabel={`${product.title}, ${formatCoins(product.price)} coins`}
      style={[
        styles.card,
        isGrid ? styles.gridCard : styles.listCard,
        isGrid && width ? { width } : null,
      ]}
    >
      <View style={isGrid ? styles.gridImageFrame : styles.listImageFrame}>
        <Image
          source={imageSource}
          style={styles.image}
          resizeMode="contain"
          onError={() => setImageError(true)}
        />
        {isOwned ? (
          <View style={styles.ownedBadge}>
            <Ionicons name="checkmark-circle" size={12} color={COLORS.success} />
            <Text style={styles.ownedText}>Owned</Text>
          </View>
        ) : null}
      </View>

      <View style={isGrid ? styles.gridBody : styles.listBody}>
        <Text numberOfLines={1} style={styles.category}>
          {formatCategoryLabel(product.category)}
        </Text>

        <Text numberOfLines={2} style={styles.title}>
          {product.title}
        </Text>

        <View style={styles.footerRow}>
          <View style={styles.pricePill}>
            <Image source={APP_ASSETS.goldCoin} style={styles.coinIcon} />
            <Text numberOfLines={1} style={styles.priceText}>
              {formatCoins(product.price)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    ...SHADOWS.sm,
  },
  gridCard: {
    padding: SPACING.md,
    justifyContent: "space-between",
  },
  listCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    gap: SPACING.md,
  },
  gridImageFrame: {
    width: "100%",
    height: 132,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  listImageFrame: {
    width: 92,
    height: 92,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    padding: SPACING.xs,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  ownedBadge: {
    position: "absolute",
    top: 6,
    left: 6,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    gap: 3,
  },
  ownedText: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.success,
  },
  gridBody: {
    marginTop: SPACING.md,
    flex: 1,
    justifyContent: "space-between",
  },
  listBody: {
    flex: 1,
    justifyContent: "space-between",
    minHeight: 86,
  },
  category: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  title: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  footerRow: {
    marginTop: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.xs,
  },
  pricePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  coinIcon: {
    width: 14,
    height: 14,
    resizeMode: "contain",
    marginRight: 4,
  },
  priceText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.accentDark,
  },
});
