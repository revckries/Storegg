import React from "react";
import { useLocalSearchParams } from "expo-router";
import { ProductDetailScreen } from "@/src/frontend/screens/ProductDetailScreen";

export default function ProductDetailRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const rawId = Array.isArray(id) ? id[0] : id;
  const parsedId = Number(rawId);

  return <ProductDetailScreen productId={parsedId} />;
}
