import { ENDPOINTS } from "../api/endpoints";
import { ApiError, httpClient } from "../api/httpClient";
import type { Product, ProductFilter } from "../types";

const CACHE_TTL_MS = 5 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  fetchedAt: number;
}

let productsCache: CacheEntry<Product[]> | null = null;
const productByIdCache = new Map<number, CacheEntry<Product>>();

function isFresh(fetchedAt: number): boolean {
  return Date.now() - fetchedAt < CACHE_TTL_MS;
}

function normalizeProduct(raw: unknown): Product {
  const item = raw as Record<string, unknown>;
  const id = Number(item.id);
  const rawPrice = Number(item.price);
  const price = Number.isFinite(rawPrice) ? Math.round(rawPrice * 100) / 100 : 0;

  const rawRating = item.rating as Record<string, unknown> | undefined;
  const rating =
    rawRating && Number.isFinite(Number(rawRating.rate))
      ? {
          rate: Number(rawRating.rate),
          count: Number.isFinite(Number(rawRating.count)) ? Number(rawRating.count) : 0,
        }
      : undefined;

  return {
    id: Number.isFinite(id) ? id : 0,
    title: typeof item.title === "string" ? item.title.trim() : "Untitled Product",
    price,
    description: typeof item.description === "string" ? item.description.trim() : "",
    category:
      typeof item.category === "string" && item.category.trim().length > 0
        ? item.category.trim()
        : "general",
    image: typeof item.image === "string" ? item.image : "",
    rating,
  };
}

export async function getProducts(forceRefresh = false): Promise<Product[]> {
  if (!forceRefresh && productsCache && isFresh(productsCache.fetchedAt)) {
    return productsCache.data;
  }

  const response = await httpClient.get<unknown[]>(ENDPOINTS.PRODUCTS);
  if (!Array.isArray(response.data)) {
    throw new ApiError("Invalid product list received from server.");
  }

  const normalized = response.data.map(normalizeProduct).filter((item) => item.id > 0);
  const now = Date.now();
  productsCache = { data: normalized, fetchedAt: now };

  for (const product of normalized) {
    productByIdCache.set(product.id, { data: product, fetchedAt: now });
  }

  return normalized;
}

export async function getProductById(id: number, forceRefresh = false): Promise<Product> {
  if (!Number.isFinite(id) || id <= 0) {
    throw new ApiError("Invalid product ID.", { status: 400 });
  }

  if (!forceRefresh) {
    const cached = productByIdCache.get(id);
    if (cached && isFresh(cached.fetchedAt)) {
      return cached.data;
    }

    if (productsCache && isFresh(productsCache.fetchedAt)) {
      const fromList = productsCache.data.find((p) => p.id === id);
      if (fromList) {
        return fromList;
      }
    }
  }

  const response = await httpClient.get<unknown>(ENDPOINTS.PRODUCT_BY_ID(id));
  if (!response.data || typeof response.data !== "object") {
    throw new ApiError("Product not found.", { status: 404 });
  }

  const normalized = normalizeProduct(response.data);
  if (normalized.id <= 0) {
    throw new ApiError("Product not found.", { status: 404 });
  }

  productByIdCache.set(normalized.id, { data: normalized, fetchedAt: Date.now() });
  return normalized;
}

export function getCategories(products: Product[]): string[] {
  const unique = new Set<string>();
  for (const product of products) {
    if (product.category) {
      unique.add(product.category);
    }
  }
  return ["all", ...Array.from(unique).sort((a, b) => a.localeCompare(b))];
}

export function filterProducts(products: Product[], filter: ProductFilter): Product[] {
  const query = filter.query.trim().toLowerCase();
  const category = filter.category.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      !category || category === "all" || product.category.toLowerCase() === category;
    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    return (
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });
}

export function clearCache(): void {
  productsCache = null;
  productByIdCache.clear();
}
