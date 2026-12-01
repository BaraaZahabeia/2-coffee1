import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store';
import type { Category } from '@/types';

interface CategoryTabsProps {
  categories: Category[];
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

export function CategoryTabs({ categories, scrollRef }: CategoryTabsProps) {
  const { selectedCategory, setSelectedCategory } = useUIStore();

  const handleSelect = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    if (scrollRef?.current && categoryId) {
      const activeTab = scrollRef.current.querySelector(`[data-category="${categoryId}"]`);
      if (activeTab) {
        activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center' });
      }
    }
  };

  return (
    <div
      ref={scrollRef}
      className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide"
      role="tablist"
      aria-label="تصنيفات المنتجات"
    >
      <motion.button
        onClick={() => handleSelect(null)}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'card-category whitespace-nowrap flex items-center gap-2',
          !selectedCategory && 'card-category-active'
        )}
        role="tab"
        aria-selected={!selectedCategory}
        data-category="all"
      >
        <span className="font-medium">الكل</span>
      </motion.button>

      {categories.map((category) => (
        <motion.button
          key={category.id}
          onClick={() => handleSelect(category.id)}
          whileTap={{ scale: 0.95 }}
          className={cn(
            'card-category whitespace-nowrap flex items-center gap-2',
            selectedCategory === category.id && 'card-category-active'
          )}
          role="tab"
          aria-selected={selectedCategory === category.id}
          data-category={category.id}
        >
          <span className="font-medium">{category.name}</span>
        </motion.button>
      ))}
    </div>
  );
}