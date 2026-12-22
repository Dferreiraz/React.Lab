import React from 'react';

const base = 'inline-flex items-center justify-center font-so-body font-medium rounded-lg transition-all duration-300 gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-[1.125rem] font-semibold rounded-2xl',
};

const variants = {
  primary: 'bg-[#1D4ED8] text-white shadow-sm border-0 hover:bg-[#1E40AF] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  secondary: 'bg-[#0D9488] text-white border-0 hover:bg-[#0F766E] hover:shadow-md hover:-translate-y-0.5',
  outline: 'bg-transparent text-[#1D4ED8] border border-[#1D4ED8] hover:bg-[#F8FAFC] hover:-translate-y-0.5',
  text: 'bg-transparent text-[#475569] px-0 border-0 hover:text-[#1D4ED8]',
};

export function Button({
  children,
  variant = 'primary', // primary, secondary, outline, text
  size = 'md', // sm, md, lg
  className = '',
  ...props
}) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
