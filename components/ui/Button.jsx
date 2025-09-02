export default function Button({ children, className = '', variant = 'primary', ...props }) {
  const base = 'px-4 py-2 rounded-md text-sm font-medium transition inline-flex items-center gap-2';
  const variants = {
    primary: 'bg-amber-700 text-white hover:bg-amber-800',
    outline: 'bg-white border border-amber-700 text-amber-700 hover:bg-amber-50',
    secondary: 'bg-stone-100 text-stone-900 hover:bg-stone-200',
    ghost: 'bg-transparent text-amber-700 hover:bg-amber-50'
  };
  return <button {...props} className={`${base} ${variants[variant] || variants.primary} ${className}`}>{children}</button>;
}
