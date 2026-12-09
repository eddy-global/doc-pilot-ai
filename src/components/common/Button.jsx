import React from 'react';

const VARIANTS = {
  primary:   'bg-accent text-white hover:bg-accent/90 shadow-sm',
  secondary: 'bg-panel2 text-ink border border-line hover:border-line2 hover:text-ink',
  ghost:     'text-ink2 hover:text-ink hover:bg-panel2',
  danger:    'bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20',
  outline:   'border border-line text-ink2 hover:text-ink hover:border-line2 bg-transparent',
};

const SIZES = {
  sm: 'px-2.5 py-1.5 text-[12px] gap-1.5 rounded-lg',
  md: 'px-3.5 py-2   text-[13px] gap-2   rounded-lg',
  lg: 'px-5   py-2.5 text-[13px] gap-2   rounded-xl',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-all duration-150
        disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer
        ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
