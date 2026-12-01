import React from 'react';
import { Bell, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store';
import { cn } from '@/lib/utils';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  className?: string;
}

export function Header({ title, showBack = false, onBack, className }: HeaderProps) {
  const cartCount = useCartStore((state) => state.getTotalItems());

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-soft-gray',
        className
      )}
      role="banner"
    >
      <div className="container-app px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            {showBack && (
              <button
                onClick={onBack}
                className="p-2 rounded-full text-black-deep/60 hover:bg-cream-beige transition-colors"
                aria-label="العودة"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <h1 className="font-heading text-xl font-semibold text-black-deep flex-1 text-center">
              {title || '2 Coffee'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="relative p-2 rounded-full text-black-deep/60 hover:bg-cream-beige transition-colors"
              aria-label="الإشعارات"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button
              className="relative p-2 rounded-full text-black-deep/60 hover:bg-cream-beige transition-colors"
              aria-label="السلة"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-warm-brown text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}