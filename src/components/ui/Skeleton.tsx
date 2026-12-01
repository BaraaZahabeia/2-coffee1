import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'animate-pulse bg-soft-gray rounded',
        className
      )}
      {...props}
    />
  )
);

Skeleton.displayName = 'Skeleton';

export const ProductCardSkeleton = () => (
  <div className="card-product">
    <Skeleton className="aspect-square w-full" />
    <div className="p-4 space-y-3">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-5 w-20" />
      <Skeleton className="h-12 w-full rounded-[var(--radius-button)]" />
    </div>
  </div>
);

export const CategorySkeleton = () => (
  <Skeleton className="h-10 w-24 rounded-full" />
);

export const PageSkeleton = () => (
  <div className="container-app space-y-8">
    <div className="flex items-center justify-between">
      <Skeleton className="h-8 w-32" />
      <div className="flex gap-2">
        <Skeleton className="h-10 w-10 rounded-full" />
        <Skeleton className="h-10 w-10 rounded-full" />
      </div>
    </div>
    <Skeleton className="h-48 w-full rounded-[var(--radius-card)]" />
    <div className="flex gap-3 overflow-x-auto pb-4">
      {[...Array(5)].map((_, i) => <CategorySkeleton key={i} />)}
    </div>
    <div className="grid grid-cols-2 gap-4">
      {[...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}
    </div>
  </div>
);