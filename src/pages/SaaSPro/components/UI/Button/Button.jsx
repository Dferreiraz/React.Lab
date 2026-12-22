const variantClasses = {
  primary: 'bg-[#4CAF50] text-white enabled:hover:bg-[#43a047]',
  secondary: 'bg-[#3B7CF6] text-white enabled:hover:bg-[#3367d6]',
  ghost: 'bg-transparent text-[#717171] enabled:hover:bg-[#F3F4F6] enabled:hover:text-[#263238]',
  danger: 'bg-[#f44336] text-white enabled:hover:bg-[#e53935]',
};

const sizeClasses = {
  small: 'px-4 py-2 text-sm',
  medium: 'px-6 py-3 text-base',
  large: 'px-8 py-4 text-[1.125rem]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  type = 'button',
  className = '',
  icon,
  disabled = false
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 border-none rounded-lg font-['Inter',sans-serif] font-medium cursor-pointer transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed [&_i]:text-xl ${variantClasses[variant] || ''} ${sizeClasses[size] || ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <i className={`bx ${icon}`}></i>}
      {children}
    </button>
  );
}
