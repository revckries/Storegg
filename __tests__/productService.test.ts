import {
  filterProducts,
  getCategories,
} from "@/src/backend/services/productService";
import type { Product } from "@/src/backend/types";

const mockProducts: Product[] = [
  {
    id: 1,
    title: "Cotton Jacket",
    price: 55.99,
    description: "Warm jacket",
    category: "men's clothing",
    image: "https://example.com/1.png",
  },
  {
    id: 2,
    title: "Gold Ring",
    price: 168,
    description: "Minimalist ring",
    category: "jewelery",
    image: "https://example.com/2.png",
  },
  {
    id: 3,
    title: "Gaming SSD",
    price: 109,
    description: "Fast NVMe storage",
    category: "electronics",
    image: "https://example.com/3.png",
  },
];

describe("productService", () => {
  it("extracts sorted unique categories starting with all", () => {
    expect(getCategories(mockProducts)).toEqual([
      "all",
      "electronics",
      "jewelery",
      "men's clothing",
    ]);
  });

  it("filters products by search query and category", () => {
    expect(
      filterProducts(mockProducts, { query: "ring", category: "all" })
    ).toHaveLength(1);

    expect(
      filterProducts(mockProducts, { query: "", category: "electronics" })
    ).toEqual([mockProducts[2]]);

    expect(
      filterProducts(mockProducts, { query: "jacket", category: "electronics" })
    ).toEqual([]);
  });
});
