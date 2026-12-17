import { useCallback, useEffect, useMemo, useState } from "react";
import {
  filterProducts,
  getCategories,
  getProducts,
} from "@/src/backend/services/productService";
import type { Product } from "@/src/backend/types";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (forceRefresh = false) => {
    setError(null);
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const data = await getProducts(forceRefresh);
      setProducts(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load marketplace products.";
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts(false);
  }, [fetchProducts]);

  const categories = useMemo(() => getCategories(products), [products]);

  const filteredProducts = useMemo(
    () =>
      filterProducts(products, {
        query: searchQuery,
        category: selectedCategory,
      }),
    [products, searchQuery, selectedCategory]
  );

  const refresh = useCallback(() => fetchProducts(true), [fetchProducts]);
  const retry = useCallback(() => fetchProducts(false), [fetchProducts]);

  return {
    products,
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
  };
}
