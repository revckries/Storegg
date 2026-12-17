import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import type { PurchasedProduct } from "@/src/backend/types";
import { APP_ASSETS } from "@/src/constants/assets";
import { OwnedProductModal } from "@/src/frontend/components/products/OwnedProductModal";
import { AppButton } from "@/src/frontend/components/ui/AppButton";
import { AppHeader } from "@/src/frontend/components/ui/AppHeader";
import { CoinBadge } from "@/src/frontend/components/ui/CoinBadge";
import { ConfirmModal } from "@/src/frontend/components/ui/ConfirmModal";
import { EmptyState } from "@/src/frontend/components/ui/EmptyState";
import { ScreenContainer } from "@/src/frontend/components/ui/ScreenContainer";
import { useStore } from "@/src/frontend/context/StoreContext";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { formatCoins } from "@/src/frontend/utils/format";
import { triggerHaptic } from "@/src/frontend/utils/haptics";
import { useResponsive } from "@/src/frontend/utils/responsive";

export function MyProductsScreen() {
  const router = useRouter();
  const { balance, purchasedProducts, portfolioSummary, sellProduct } =
    useStore();
  const { ownedColumns, horizontalPadding, cardGap, getColumnCardWidth } =
    useResponsive();

  const [selectedProduct, setSelectedProduct] =
    useState<PurchasedProduct | null>(null);
  const [productPendingSell, setProductPendingSell] =
    useState<PurchasedProduct | null>(null);
  const [soldToastMessage, setSoldToastMessage] = useState<string | null>(null);

  const cardWidth =
    ownedColumns > 1 ? getColumnCardWidth(ownedColumns) : undefined;

  const requestSell = (product: PurchasedProduct) => {
    setSelectedProduct(null);
    setProductPendingSell(product);
  };

  const confirmSell = () => {
    if (!productPendingSell) return;

    const result = sellProduct(productPendingSell.id);
    if (result.ok && result.data) {
      triggerHaptic("success");
      setSoldToastMessage(
        `${result.data.soldProduct.title} sold for +${formatCoins(
          result.data.soldProduct.price
        )} coins.`
      );
    }
    setProductPendingSell(null);
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="My Products"
        subtitle="Your purchased collection"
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
        {purchasedProducts.length === 0 ? (
          <EmptyState
            icon="bag-handle-outline"
            title="No Products Yet"
            description="Items you buy from the Storegg marketplace will appear here so you can inspect or resell them anytime."
            actionLabel="Browse Marketplace"
            onAction={() => router.navigate("/")}
          />
        ) : (
          <FlatList
            key={`owned-${ownedColumns}`}
            data={purchasedProducts}
            keyExtractor={(item) => String(item.id)}
            numColumns={ownedColumns}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.listContent,
              { paddingHorizontal: horizontalPadding, gap: cardGap },
            ]}
            columnWrapperStyle={
              ownedColumns > 1 ? { gap: cardGap } : undefined
            }
            ListHeaderComponent={
              <View style={styles.summaryCard}>
                <View style={styles.summaryItem}>
                  <Ionicons name="cube-outline" size={20} color={COLORS.primary} />
                  <View>
                    <Text style={styles.summaryLabel}>Items Owned</Text>
                    <Text style={styles.summaryValue}>
                      {portfolioSummary.totalItems}
                    </Text>
                  </View>
                </View>

                <View style={styles.summaryDivider} />

                <View style={styles.summaryItem}>
                  <Image
                    source={APP_ASSETS.goldCoin}
                    style={styles.summaryCoinIcon}
                  />
                  <View>
                    <Text style={styles.summaryLabel}>Resell Value</Text>
                    <Text style={styles.summaryValue}>
                      {formatCoins(portfolioSummary.totalValue)} Coins
                    </Text>
                  </View>
                </View>
              </View>
            }
            renderItem={({ item }) => (
              <OwnedItemCard
                product={item}
                width={cardWidth}
                onInspect={() => setSelectedProduct(item)}
                onSell={() => requestSell(item)}
              />
            )}
          />
        )}
      </ScreenContainer>

      <OwnedProductModal
        visible={Boolean(selectedProduct)}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSellPress={requestSell}
      />

      <ConfirmModal
        visible={Boolean(productPendingSell)}
        tone="warning"
        title="Sell Product?"
        message={
          productPendingSell
            ? `Sell "${productPendingSell.title}" and receive +${formatCoins(
                productPendingSell.price
              )} coins back to your wallet?`
            : ""
        }
        confirmLabel="Sell Item"
        confirmVariant="danger"
        cancelLabel="Keep It"
        onConfirm={confirmSell}
        onCancel={() => setProductPendingSell(null)}
      />

      <ConfirmModal
        visible={Boolean(soldToastMessage)}
        tone="success"
        title="Sold!"
        message={soldToastMessage ?? ""}
        confirmLabel="OK"
        onConfirm={() => setSoldToastMessage(null)}
      />
    </View>
  );
}

interface OwnedItemCardProps {
  product: PurchasedProduct;
  width?: number;
  onInspect: () => void;
  onSell: () => void;
}

function OwnedItemCard({
  product,
  width,
  onInspect,
  onSell,
}: OwnedItemCardProps) {
  const [imageError, setImageError] = useState(false);
  const imageSource =
    !imageError && product.image ? { uri: product.image } : APP_ASSETS.placeholder;

  return (
    <TouchableOpacity
      onPress={onInspect}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Inspect ${product.title}`}
      style={[styles.card, width ? { width } : null]}
    >
      <View style={styles.imageFrame}>
        <Image
          source={imageSource}
          style={styles.image}
          resizeMode="contain"
          onError={() => setImageError(true)}
        />
      </View>

      <View style={styles.infoColumn}>
        <Text numberOfLines={2} style={styles.itemTitle}>
          {product.title}
        </Text>

        <View style={styles.priceRow}>
          <Image source={APP_ASSETS.goldCoin} style={styles.coinSmall} />
          <Text style={styles.itemPrice}>{formatCoins(product.price)} Coins</Text>
        </View>
      </View>

      <AppButton
        label="Sell"
        variant="danger"
        size="sm"
        onPress={onSell}
        style={styles.sellBtn}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...SHADOWS.sm,
  },
  summaryItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  summaryCoinIcon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  summaryValue: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  summaryDivider: {
    width: 1,
    height: 36,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    ...SHADOWS.sm,
  },
  imageFrame: {
    width: 76,
    height: 76,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    padding: SPACING.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  infoColumn: {
    flex: 1,
    justifyContent: "center",
  },
  itemTitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  priceRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  coinSmall: {
    width: 14,
    height: 14,
    resizeMode: "contain",
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.success,
  },
  sellBtn: {
    minWidth: 72,
  },
});
