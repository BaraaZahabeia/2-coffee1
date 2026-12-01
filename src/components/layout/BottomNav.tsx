import React from 'react';
import { Home, Heart, Star, ShoppingBag } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'الرئيسية', icon: Home },
  { path: '/favorites', label: 'المفضلة', icon: Heart },
  { path: '/points', label: 'النقاط', icon: Star },
  { path: '/orders', label: 'الطلبات', icon: ShoppingBag },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-soft-gray safe-area-bottom"
      role="navigation"
      aria-label="التنقل الرئيسي"
    >
      <div className="flex justify-around py-2">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => window.location.href = path}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 transition-all duration-200',
                isActive
                  ? 'text-warm-brown'
                  : 'text-black-deep/50 hover:text-black-deep/80'
              )}
              aria-current={isActive ? 'page' : undefined}
              aria-label={label}
            >
              <Icon className={cn('w-6 h-6 transition-transform', isActive && 'scale-110')} />
              <span className={cn('text-xs font-medium', isActive && 'font-semibold')}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}