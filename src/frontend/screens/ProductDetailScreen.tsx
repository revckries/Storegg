import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { roundCurrency } from "@/src/backend/services/walletService";
import { APP_ASSETS } from "@/src/constants/assets";
import { ImageZoomModal } from "@/src/frontend/components/products/ImageZoomModal";
import { AppButton } from "@/src/frontend/components/ui/AppButton";
import { AppHeader } from "@/src/frontend/components/ui/AppHeader";
import { CoinBadge } from "@/src/frontend/components/ui/CoinBadge";
import { ConfirmModal, type ConfirmModalProps } from "@/src/frontend/components/ui/ConfirmModal";
import { EmptyState } from "@/src/frontend/components/ui/EmptyState";
import { ScreenContainer } from "@/src/frontend/components/ui/ScreenContainer";
import { useStore } from "@/src/frontend/context/StoreContext";
import { useProductDetail } from "@/src/frontend/hooks/useProductDetail";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { formatCategoryLabel, formatCoins } from "@/src/frontend/utils/format";
import { triggerHaptic } from "@/src/frontend/utils/haptics";
import { useResponsive } from "@/src/frontend/utils/responsive";

interface ProductDetailScreenProps {
  productId: number;
}

export function ProductDetailScreen({ productId }: ProductDetailScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { balance, isOwned, buyProduct } = useStore();
  const { product, loading, error, retry } = useProductDetail(productId);
  const { isTablet, horizontalPadding, contentMaxWidth, scaleFont } =
    useResponsive();

  const [zoomVisible, setZoomVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [modalConfig, setModalConfig] = useState<
    Omit<ConfirmModalProps, "visible"> | null
  >(null);

  const owned = product ? isOwned(product.id) : false;
  const canAfford = product ? balance >= product.price : false;
  const shortfall = product
    ? roundCurrency(Math.max(0, product.price - balance))
    : 0;

  const handleBuy = () => {
    if (!product) return;

    const result = buyProduct(product);
    if (result.ok) {
      triggerHaptic("success");
      setModalConfig({
        tone: "success",
        title: "Purchase Successful",
        message: `${product.title} has been added to My Products.`,
        confirmLabel: "View My Products",
        confirmVariant: "primary",
        cancelLabel: "Stay Here",
        onConfirm: () => {
          setModalConfig(null);
          router.replace("/my-products");
        },
        onCancel: () => setModalConfig(null),
      });
      return;
    }

    triggerHaptic("warning");
    setModalConfig({
      tone: "warning",
      title: "Unable to Purchase",
      message: result.error ?? "Please check your coin balance.",
      confirmLabel: "Earn Coins",
      confirmVariant: "primary",
      cancelLabel: "Close",
      onConfirm: () => {
        setModalConfig(null);
        router.push("/minigame");
      },
      onCancel: () => setModalConfig(null),
    });
  };

  const imageSource =
    !imageError && product?.image
      ? { uri: product.image }
      : APP_ASSETS.placeholder;

  return (
    <View style={styles.root}>
      <AppHeader
        title="Product Details"
        showBack
        rightElement={
          <CoinBadge
            balance={balance}
            compact
            showLabel={false}
            onPress={() => router.push("/minigame")}
          />
        }
      />

      <ScreenContainer>
        {loading ? (
          <EmptyState
            mode="loading"
            title="Loading Product"
            description="Retrieving product details..."
          />
        ) : error || !product ? (
          <EmptyState
            mode="error"
            title="Product Unavailable"
            description={error ?? "This product could not be found."}
            actionLabel="Retry"
            onAction={retry}
          />
        ) : (
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                styles.scrollContent,
                { paddingHorizontal: horizontalPadding },
              ]}
            >
              <View
                style={[
                  styles.layoutContainer,
                  isTablet && styles.tabletSplitRow,
                ]}
              >
                <TouchableOpacity
                  onPress={() => setZoomVisible(true)}
                  activeOpacity={0.9}
                  accessibilityRole="button"
                  accessibilityLabel="Tap to zoom product image"
                  style={[
                    styles.imageCard,
                    isTablet && styles.tabletImageCard,
                  ]}
                >
                  <Image
                    source={imageSource}
                    style={styles.productImage}
                    resizeMode="contain"
                    onError={() => setImageError(true)}
                  />
                  <View style={styles.zoomHintPill}>
                    <Ionicons
                      name="expand-outline"
                      size={14}
                      color={COLORS.textSecondary}
                    />
                    <Text style={styles.zoomHintText}>Tap to zoom</Text>
                  </View>
                </TouchableOpacity>

                <View
                  style={[
                    styles.detailsCard,
                    isTablet && styles.tabletDetailsCard,
                  ]}
                >
                  <View style={styles.metaRow}>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryText}>
                        {formatCategoryLabel(product.category)}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[styles.title, { fontSize: scaleFont(21) }]}
                  >
                    {product.title}
                  </Text>

                  <View style={styles.priceBox}>
                    <Image source={APP_ASSETS.goldCoin} style={styles.coinIcon} />
                    <Text style={styles.priceValue}>
                      {formatCoins(product.price)} Coins
                    </Text>
                  </View>

                  <View style={styles.divider} />

                  <Text style={styles.descriptionLabel}>Description</Text>
                  <Text style={styles.descriptionText}>
                    {product.description || "No description available."}
                  </Text>
                </View>
              </View>
            </ScrollView>

            <View
              style={[
                styles.bottomBarOuter,
                { paddingBottom: Math.max(insets.bottom, SPACING.md) },
              ]}
            >
              <View
                style={[
                  styles.bottomBarInner,
                  {
                    maxWidth: contentMaxWidth,
                    paddingHorizontal: horizontalPadding,
                  },
                ]}
              >
                <View style={styles.bottomPriceColumn}>
                  <Text style={styles.bottomPriceLabel}>
                    {owned
                      ? "In Your Inventory"
                      : canAfford
                      ? "Price"
                      : `Need ${formatCoins(shortfall)} more`}
                  </Text>
                  <Text
                    style={[
                      styles.bottomPriceAmount,
                      !canAfford && !owned && styles.insufficientText,
                    ]}
                  >
                    {formatCoins(product.price)} Coins
                  </Text>
                </View>

                <View style={styles.bottomActionColumn}>
                  {owned ? (
                    <AppButton
                      label="Owned • View Items"
                      variant="secondary"
                      icon="checkmark-circle"
                      onPress={() => router.push("/my-products")}
                      fullWidth
                    />
                  ) : canAfford ? (
                    <AppButton
                      label="Buy Now"
                      variant="success"
                      icon="cart-outline"
                      onPress={handleBuy}
                      fullWidth
                    />
                  ) : (
                    <AppButton
                      label="Play Minigame"
                      variant="primary"
                      icon="egg-outline"
                      onPress={() => router.push("/minigame")}
                      fullWidth
                    />
                  )}
                </View>
              </View>
            </View>

            <ImageZoomModal
              visible={zoomVisible}
              imageUri={imageError ? undefined : product.image}
              onClose={() => setZoomVisible(false)}
            />
          </>
        )}
      </ScreenContainer>

      {modalConfig ? <ConfirmModal visible {...modalConfig} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  layoutContainer: {
    gap: SPACING.lg,
  },
  tabletSplitRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.xl,
  },
  imageCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    height: 270,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    ...SHADOWS.sm,
  },
  tabletImageCard: {
    flex: 1,
    height: 360,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  zoomHintPill: {
    position: "absolute",
    bottom: SPACING.md,
    right: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  zoomHintText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  detailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    ...SHADOWS.sm,
  },
  tabletDetailsCard: {
    flex: 1.25,
  },
  metaRow: {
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
    fontWeight: "700",
    color: COLORS.primary,
  },
  title: {
    marginTop: SPACING.md,
    fontWeight: "700",
    color: COLORS.textPrimary,
    lineHeight: 28,
  },
  priceBox: {
    marginTop: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
  },
  coinIcon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
    marginRight: SPACING.sm,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.success,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: SPACING.lg,
  },
  descriptionLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.textSecondary,
  },
  bottomBarOuter: {
    width: "100%",
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
    alignItems: "center",
    ...SHADOWS.md,
  },
  bottomBarInner: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.md,
  },
  bottomPriceColumn: {
    flexShrink: 0,
  },
  bottomPriceLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  bottomPriceAmount: {
    marginTop: 2,
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  insufficientText: {
    color: COLORS.danger,
  },
  bottomActionColumn: {
    flex: 1,
    maxWidth: 260,
  },
});
