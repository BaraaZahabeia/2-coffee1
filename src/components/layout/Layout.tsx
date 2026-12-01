import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { cn } from '@/lib/utils';

interface LayoutProps {
  showHeader?: boolean;
  showBottomNav?: boolean;
  headerTitle?: string;
  className?: string;
}

export function Layout({
  showHeader = true,
  showBottomNav = true,
  headerTitle,
  className,
}: LayoutProps) {
  return (
    <div className={cn('min-h-screen bg-white', className)}>
      {showHeader && <Header title={headerTitle} />}
      <main
        className={cn(
          'pt-16 pb-24',
          showHeader && 'pt-16',
          showBottomNav && 'pb-28',
          'container-app'
        )}
        role="main"
      >
        <Outlet />
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}