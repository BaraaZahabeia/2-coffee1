import { useState, useEffect, useCallback } from 'react';
import type { Product, Category } from '@/types';
import { products, categories } from '@/lib/mock-data';
import { useUIStore, useCartStore, useFavoritesStore, useUserStore } from '@/store';

export function useProducts() {
  const [allProducts] = useState<Product[]>(products);
  const [loading, setLoading] = useState(false);
  const { selectedCategory, searchQuery } = useUIStore();

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = !selectedCategory || product.categoryId === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && product.isAvailable;
  });

  const getProductById = useCallback(
    (id: string) => allProducts.find((p) => p.id === id),
    [allProducts]
  );

  const getBestSellers = useCallback(() => allProducts.filter((p) => p.isBestSeller && p.isAvailable), [allProducts]);

  const getProductsByCategory = useCallback(
    (categoryId: string) => allProducts.filter((p) => p.categoryId === categoryId && p.isAvailable),
    [allProducts]
  );

  return {
    products: filteredProducts,
    allProducts,
    loading,
    getProductById,
    getBestSellers,
    getProductsByCategory,
  };
}

export function useCategories() {
  return { categories };
}