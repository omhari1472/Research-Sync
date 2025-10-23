import React from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = {
  variant: {
    default: 'bg-primary text-white hover:bg-primary-700 active:bg-primary-800',
    secondary: 'bg-slate-600 text-white hover:bg-slate-700 active:bg-slate-800',
    outline: 'border-2 border-primary text-primary hover:bg-primary-50 active:bg-primary-100',
    ghost: 'text-slate-700 hover:bg-slate-100 active:bg-slate-200',
    link: 'text-primary underline-offset-4 hover:underline',
    destructive: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
  },
  size: {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 px-3 text-sm',
    lg: 'h-11 px-8',
    icon: 'h-10 w-10',
  },
};

export const Button = React.forwardRef(
  ({ className, variant = 'default', size = 'default', children, ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          buttonVariants.variant[variant],
          buttonVariants.size[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

