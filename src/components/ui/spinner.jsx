export default function Spinner({ size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-10 w-10 border-4',
  };

  return (
    <div
      className={`animate-spin rounded-full border-slate-200 border-t-emerald-600 ${sizes[size]}`}
      role="status"
      aria-label="Loading"
    />
  );
}