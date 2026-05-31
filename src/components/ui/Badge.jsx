const variantClasses = {
  default: 'bg-gray-100 text-gray-700',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-indigo-100 text-indigo-700',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  const base = 'inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full';
  const colors = variantClasses[variant] ?? variantClasses.default;

  return (
    <span className={`${base} ${colors} ${className}`}>
      {children}
    </span>
  );
}
