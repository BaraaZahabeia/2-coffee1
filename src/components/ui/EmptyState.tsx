import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn('flex flex-col items-center justify-center text-center py-16 px-4', className)}
      role="status"
      aria-live="polite"
    >
      <div className="w-20 h-20 rounded-2xl bg-cream-beige flex items-center justify-center mb-6 text-black-deep/30">
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="font-heading text-xl font-semibold text-black-deep mb-2">{title}</h3>
      <p className="text-black-deep/50 text-sm max-w-xs mb-6 leading-relaxed">{description}</p>
      {action && (
        <Button variant={action.variant || 'primary'} onClick={action.onClick} className="w-full max-w-xs">
          {action.label}
        </Button>
      )}
    </div>
  );
}