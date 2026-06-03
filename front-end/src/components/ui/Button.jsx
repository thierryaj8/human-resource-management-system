export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const variants = {
    primary: 'bg-black text-white hover:bg-gray-800',
    secondary: 'border border-gray-400 bg-white text-black hover:bg-gray-100',
    edit: 'bg-blue-600 text-white hover:bg-blue-700',
    danger: 'bg-red-600 text-white hover:bg-red-700'
  };
  const sizes = {
    md: 'min-h-10 px-4 py-2 text-sm',
    sm: 'px-2.5 py-1 text-xs'
  };

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-lg font-medium disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
