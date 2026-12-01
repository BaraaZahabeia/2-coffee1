import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Plus, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore, useFavoritesStore } from '@/store';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
  onPress?: () => void;
}

export function ProductCard({ product, variant = 'default', onPress }: ProductCardProps) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const { addItem, items: cartItems } = useCartStore();
  const inCart = cartItems.some((i) => i.product.id === product.id);
  const cartQuantity = cartItems.find((i) => i.product.id === product.id)?.quantity || 0;
  const isFav = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product);
  };

  if (variant === 'featured') {
    return (
      <motion.div
        className="relative overflow-hidden rounded-[var(--radius-card)]"
        whileHover={{ scale: 1.02 }}
        onClick={onPress}
      >
        <div className="aspect-[4/3] relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <AnimatePresence mode="wait">
              {product.isBestSeller && (
                <motion.span
                  key="bestseller"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-warm-brown text-white text-sm font-medium rounded-full mb-2"
                >
                  <span className="text-yellow-300">★</span>
                  الأكثر مبيعاً
                </motion.span>
              )}
            </AnimatePresence>
            <h3 className="font-heading text-2xl font-bold mb-1">{product.name}</h3>
            <p className="text-white/80 text-sm mb-4 line-clamp-2">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="font-heading text-xl font-bold">{product.price.toLocaleString('ar-SA')} ر.س</span>
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-warm-brown px-6 py-2.5 rounded-[var(--radius-button)] font-medium hover:bg-cream-beige transition-colors"
              >
                أضف للطلب
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.article
      className={cn('card-product', variant === 'compact' && 'flex gap-3 p-3')}
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(10,10,10,0.08)' }}
      onClick={onPress}
    >
      <div
        className={cn(
          'relative overflow-hidden bg-cream-beige',
          variant === 'default' ? 'aspect-square' : 'w-24 h-24 flex-shrink-0 rounded-xl'
        )}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <AnimatePresence mode="wait">
          {product.isBestSeller && (
            <motion.span
              key="bestseller"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-2 right-2 bg-warm-brown text-white text-xs font-medium px-2 py-0.5 rounded-full"
            >
              الأكثر مبيعاً
            </motion.span>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {inCart && (
            <motion.div
              key="quantity"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute bottom-2 left-2 right-2 flex justify-center"
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-2 shadow-medium">
                <motion.button
                  onClick={(e) => { e.stopPropagation(); addItem(product, -1); }}
                  whileTap={{ scale: 0.9 }}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-black-deep hover:bg-cream-beige"
                  aria-label="تقليل الكمية"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </motion.button>
                <span className="font-semibold text-black-deep w-8 text-center">{cartQuantity}</span>
                <motion.button
                  onClick={(e) => { e.stopPropagation(); addItem(product); }}
                  whileTap={{ scale: 0.9 }}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-warm-brown hover:bg-warm-brown/10"
                  aria-label="زيادة الكمية"
                >
                  <Plus className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {variant !== 'compact' && (
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-heading text-lg font-semibold text-black-deep line-clamp-1">
                {product.name}
              </h3>
              <p className="text-sm text-black-deep/60 line-clamp-2 mt-1">{product.description}</p>
            </div>
            <motion.button
              onClick={handleToggleFavorite}
              whileTap={{ scale: 0.9 }}
              className={cn(
                'p-2 rounded-full transition-colors flex-shrink-0',
                isFav ? 'bg-red-50 text-red-500' : 'text-black-deep/40 hover:bg-cream-beige hover:text-red-500'
              )}
              aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
              aria-pressed={isFav}
            >
              <Heart className={cn('w-5 h-5', isFav && 'fill-current')} />
            </motion.button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-soft-gray">
            <span className="font-heading text-xl font-bold text-warm-brown">
              {product.price.toLocaleString('ar-SA')} ر.س
            </span>
            {inCart ? (
              <motion.button
                onClick={(e) => { e.stopPropagation(); addItem(product, -cartQuantity); }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-sm px-4 py-2"
              >
                <Check className="w-4 h-4 ml-1" />
                مضاف
              </motion.button>
            ) : (
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm px-4 py-2"
              >
                <Plus className="w-4 h-4 ml-1" />
                إضافة
              </motion.button>
            )}
          </div>
        </div>
      )}
    </motion.article>
  );
}