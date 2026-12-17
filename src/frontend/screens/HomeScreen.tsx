import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import type { Product } from "@/src/backend/types";
import { CategoryFilter } from "@/src/frontend/components/products/CategoryFilter";
import { ProductCard } from "@/src/frontend/components/products/ProductCard";
import { AppHeader } from "@/src/frontend/components/ui/AppHeader";
import { CoinBadge } from "@/src/frontend/components/ui/CoinBadge";
import { EmptyState } from "@/src/frontend/components/ui/EmptyState";
import { ScreenContainer } from "@/src/frontend/components/ui/ScreenContainer";
import { SearchBar } from "@/src/frontend/components/ui/SearchBar";
import { useStore } from "@/src/frontend/context/StoreContext";
import { useProducts } from "@/src/frontend/hooks/useProducts";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";
import { useResponsive } from "@/src/frontend/utils/responsive";

export function HomeScreen() {
  const router = useRouter();
  const { balance, isOwned } = useStore();
  const {
    filteredProducts,
    categories,
    selectedCategory,
    searchQuery,
    loading,
    refreshing,
    error,
    setSearchQuery,
    setSelectedCategory,
    refresh,
    retry,
  } = useProducts();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const {
    gridColumns,
    horizontalPadding,
    cardGap,
    getColumnCardWidth,
    scaleFont,
  } = useResponsive();

  const activeColumns = viewMode === "grid" ? gridColumns : 1;
  const gridCardWidth = getColumnCardWidth(gridColumns);

  const handleOpenProduct = (product: Product) => {
    router.push({
      pathname: "/detail/[id]",
      params: { id: String(product.id) },
    });
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Storegg"
        subtitle="Shop smart, crack eggs"
        rightElement={
          <CoinBadge
            balance={balance}
            compact
            showLabel={false}
            onPress={() => router.push("/minigame")}
          />
        }
      >
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </AppHeader>

      <ScreenContainer>
        {loading ? (
          <EmptyState
            mode="loading"
            title="Loading Marketplace"
            description="Fetching the latest products for your store..."
          />
        ) : error ? (
          <EmptyState
            mode="error"
            title="Could Not Load Products"
            description={error}
            actionLabel="Try Again"
            onAction={retry}
          />
        ) : (
          <>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              horizontalPadding={horizontalPadding}
            />

            <View
              style={[
                styles.sectionHeader,
                { paddingHorizontal: horizontalPadding },
              ]}
            >
              <Text
                style={[styles.sectionTitle, { fontSize: scaleFont(16) }]}
              >
                Available Products ({filteredProducts.length})
              </Text>

              <View style={styles.viewToggle}>
                <TouchableOpacity
                  onPress={() => setViewMode("grid")}
                  accessibilityRole="button"
                  accessibilityLabel="Grid view"
                  accessibilityState={{ selected: viewMode === "grid" }}
                  style={[
                    styles.toggleButton,
                    viewMode === "grid" && styles.toggleButtonActive,
                  ]}
                >
                  <Ionicons
                    name="grid"
                    size={16}
                    color={
                      viewMode === "grid"
                        ? COLORS.textOnPrimary
                        : COLORS.textSecondary
                    }
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setViewMode("list")}
                  accessibilityRole="button"
                  accessibilityLabel="List view"
                  accessibilityState={{ selected: viewMode === "list" }}
                  style={[
                    styles.toggleButton,
                    viewMode === "list" && styles.toggleButtonActive,
                  ]}
                >
                  <Ionicons
                    name="list"
                    size={18}
                    color={
                      viewMode === "list"
                        ? COLORS.textOnPrimary
                        : COLORS.textSecondary
                    }
                  />
                </TouchableOpacity>
              </View>
            </View>

            <FlatList
              key={`${viewMode}-${activeColumns}`}
              data={filteredProducts}
              keyExtractor={(item) => String(item.id)}
              numColumns={activeColumns}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={refresh}
                  tintColor={COLORS.primary}
                  colors={[COLORS.primary]}
                />
              }
              contentContainerStyle={[
                styles.listContent,
                {
                  paddingHorizontal: horizontalPadding,
                  gap: cardGap,
                },
                filteredProducts.length === 0 && styles.emptyListContent,
              ]}
              columnWrapperStyle={
                activeColumns > 1 ? { gap: cardGap } : undefined
              }
              renderItem={({ item }) => (
                <ProductCard
                  product={item}
                  viewMode={viewMode}
                  width={viewMode === "grid" ? gridCardWidth : undefined}
                  isOwned={isOwned(item.id)}
                  onPress={() => handleOpenProduct(item)}
                />
              )}
              ListEmptyComponent={
                <EmptyState
                  icon="search-outline"
                  title="No matching products"
                  description="Try a different keyword or reset the selected category filter."
                  actionLabel="Reset Filters"
                  actionVariant="secondary"
                  onAction={handleClearFilters}
                />
              }
            />
          </>
        )}
      </ScreenContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  sectionTitle: {
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  viewToggle: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: 3,
    gap: 2,
  },
  toggleButton: {
    width: 34,
    height: 32,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleButtonActive: {
    backgroundColor: COLORS.primary,
  },
  listContent: {
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.xxl,
  },
  emptyListContent: {
    flexGrow: 1,
  },
});
