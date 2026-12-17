import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import type { PurchasedProduct } from "@/src/backend/types";
import { APP_ASSETS } from "@/src/constants/assets";
import { AppButton } from "@/src/frontend/components/ui/AppButton";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { formatCategoryLabel, formatCoins } from "@/src/frontend/utils/format";

interface OwnedProductModalProps {
  visible: boolean;
  product: PurchasedProduct | null;
  onClose: () => void;
  onSellPress: (product: PurchasedProduct) => void;
}

export function OwnedProductModal({
  visible,
  product,
  onClose,
  onSellPress,
}: OwnedProductModalProps) {
  const [imageError, setImageError] = useState(false);

  if (!product) {
    return null;
  }

  const imageSource =
    !imageError && product.image ? { uri: product.image } : APP_ASSETS.placeholder;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={styles.headerRow}>
            <Text style={styles.headerLabel}>Owned Item Details</Text>
            <TouchableOpacity
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close details"
              style={styles.closeButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close" size={22} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            <View style={styles.imageFrame}>
              <Image
                source={imageSource}
                style={styles.image}
                resizeMode="contain"
                onError={() => setImageError(true)}
              />
            </View>

            <View style={styles.metaRow}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  {formatCategoryLabel(product.category)}
                </Text>
              </View>
              <View style={styles.priceBadge}>
                <Image source={APP_ASSETS.goldCoin} style={styles.coinIcon} />
                <Text style={styles.priceText}>{formatCoins(product.price)} Coins</Text>
              </View>
            </View>

            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.description}>
              {product.description || "No description provided."}
            </Text>
          </ScrollView>

          <View style={styles.footerActions}>
            <AppButton
              label="Close"
              variant="outline"
              onPress={onClose}
              style={styles.actionBtn}
            />
            <AppButton
              label={`Sell (+${formatCoins(product.price)})`}
              variant="danger"
              icon="cash-outline"
              onPress={() => onSellPress(product)}
              style={styles.actionBtn}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  card: {
    width: "100%",
    maxWidth: 480,
    maxHeight: "85%",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOWS.lg,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  headerLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollBody: {
    paddingVertical: SPACING.lg,
  },
  imageFrame: {
    width: "100%",
    height: 180,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  metaRow: {
    marginTop: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
    flexWrap: "wrap",
  },
  categoryBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primary,
  },
  priceBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  coinIcon: {
    width: 15,
    height: 15,
    resizeMode: "contain",
    marginRight: 5,
  },
  priceText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.accentDark,
  },
  title: {
    marginTop: SPACING.md,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  description: {
    marginTop: SPACING.sm,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },
  footerActions: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    flexDirection: "row",
    gap: SPACING.md,
  },
  actionBtn: {
    flex: 1,
  },
});
