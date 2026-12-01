import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useRef } from 'react';
import { useProducts, useCategories } from '@/hooks';
import { CategoryTabs } from '@/components/product/CategoryTabs';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductCard } from '@/components/product/ProductCard';
import { SearchInput } from '@/components/ui/Input';
import { Header } from '@/components/layout/Header';
import { useUIStore, useCartStore, useUserStore } from '@/store';
import { cn } from '@/lib/utils';
import { products, categories } from '@/lib/mock-data';
import { Badge } from '@/components/ui/Badge';

export function Home() {
  const { products: filteredProducts, getBestSellers } = useProducts();
  const { categories: allCategories } = useCategories();
  const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useUIStore();
  const { user } = useUserStore();
  const { items: cartItems, getTotalItems } = useCartStore();
  const searchRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const bestSellers = getBestSellers();
  const featuredProduct = bestSellers[0];

  const handleSearchFocus = () => {
    searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header title="2 Coffee" />

      <main className="pt-16 pb-28 container-app" role="main">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="px-4 mb-6"
          ref={searchRef}
        >
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={handleSearchFocus}
            placeholder="ابحث عن مشروبك المفضل..."
            className="w-full"
          />
        </motion.div>

        {/* Hero Banner - Featured Product */}
        {featuredProduct && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
            aria-labelledby="featured-heading"
          >
            <ProductCard product={featuredProduct} variant="featured" />
          </motion.section>
        )}

        {/* Categories */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
          aria-labelledby="categories-heading"
        >
          <div className="flex items-center justify-between mb-4 px-4">
            <h2 id="categories-heading" className="font-heading text-xl font-semibold text-black-deep">
              التصنيفات
            </h2>
          </div>
          <CategoryTabs categories={allCategories} scrollRef={categoryScrollRef} />
        </motion.section>

        {/* Products Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          aria-labelledby="products-heading"
        >
          <div className="flex items-center justify-between mb-4 px-4">
            <h2 id="products-heading" className="font-heading text-xl font-semibold text-black-deep">
              {selectedCategory
                ? allCategories.find((c) => c.id === selectedCategory)?.name || 'المنتجات'
                : 'جميع المنتجات'}
            </h2>
            <span className="text-sm text-black-deep/50">
              {filteredProducts.length} منتج
            </span>
          </div>
          <ProductGrid
            products={filteredProducts}
            loading={false}
            columns={2}
            emptyMessage={
              selectedCategory
                ? 'لا توجد منتجات في هذا التصنيف'
                : 'لا توجد منتجات مطابقة للبحث'
            }
          />
        </motion.section>
      </main>
    </div>
  );
}