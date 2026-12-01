import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, Check } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { ProductCard } from '@/components/product/ProductCard';
import { useFavoritesStore, useCartStore } from '@/store';
import { cn } from '@/lib/utils';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

export function Favorites() {
  const { items: favorites, toggleFavorite } = useFavoritesStore();
  const { addItem, items: cartItems } = useCartStore();

  const favoriteProducts = favorites.map((fav) => fav.product).filter(Boolean) as Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    isBestSeller: boolean;
  }>;

  const handleAddToCart = (product: typeof favoriteProducts[0]) => {
    addItem(product as any);
  };

  const handleRemoveFavorite = (productId: string) => {
    const product = favoriteProducts.find((p) => p.id === productId);
    if (product) toggleFavorite(product as any);
  };

  if (favoriteProducts.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header title="المفضلة" showBack />
        <main className="pt-16 pb-28 container-app flex flex-col items-center justify-center min-h-[calc(100vh-120px)]">
          <EmptyState
            icon={Heart}
            title="لا توجد مفضلات بعد"
            description="ابدأ بإضافة مشروباتك المفضلة للقلب، وستجدها هنا جاهزة للطلب سريعاً"
            action={{
              label: 'استكشف القائمة',
              onClick: () => { window.location.href = '/'; },
            }}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header title="المفضلة" showBack />
      <main className="pt-16 pb-28 container-app">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 px-4"
        >
          <p className="text-black-deep/60 font-arabic">
            {favoriteProducts.length} منتج{ favoriteProducts.length === 1 ? '' : 'ات' } في المفضلة
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4" role="list" aria-label="المنتجات المفضلة">
          {favoriteProducts.map((product) => {
            const inCart = cartItems.some((i) => i.product.id === product.id);
            const cartQuantity = cartItems.find((i) => i.product.id === product.id)?.quantity || 0;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="card-product relative"
                role="listitem"
              >
                <div className="aspect-square relative overflow-hidden bg-cream-beige">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 flex gap-1">
                    <motion.button
                      onClick={() => handleRemoveFavorite(product.id)}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-red-500 hover:bg-red-50 transition-colors"
                      aria-label="إزالة من المفضلة"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </motion.button>
                    {inCart && (
                      <div className="bg-warm-brown text-white text-xs font-medium px-2 py-0.5 rounded-full">
                        في السلة
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <h3 className="font-heading text-base font-semibold text-black-deep line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-black-deep/60 line-clamp-2">{product.description}</p>

                  <div className="flex items-center justify-between pt-2 border-t border-soft-gray">
                    <span className="font-heading text-lg font-bold text-warm-brown">
                      {product.price.toLocaleString('ar-SA')} ر.س
                    </span>
                    {inCart ? (
                      <Button variant="secondary" size="sm" onClick={() => addItem(product as any, -cartQuantity)}>
                        <Check className="w-3.5 h-3.5 ml-1" />
                        مضاف
                      </Button>
                    ) : (
                      <Button size="sm" onClick={() => handleAddToCart(product)}>
                        <Plus className="w-3.5 h-3.5 ml-1" />
                        أضف
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>
    </div>
  );
}