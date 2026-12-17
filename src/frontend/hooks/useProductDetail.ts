import { useCallback, useEffect, useState } from "react";
import { getProductById } from "@/src/backend/services/productService";
import type { Product } from "@/src/backend/types";

export function useProductDetail(id: number) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProduct = useCallback(
    async (forceRefresh = false) => {
      if (!Number.isFinite(id) || id <= 0) {
        setError("Invalid product ID.");
        setProduct(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id, forceRefresh);
        setProduct(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to load product details.";
        setError(message);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    },
    [id]
  );

  useEffect(() => {
    loadProduct(false);
  }, [loadProduct]);

  const retry = useCallback(() => loadProduct(true), [loadProduct]);

  return {
    product,
    loading,
    error,
    retry,
  };
}
