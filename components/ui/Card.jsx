export function Card({ children, className = '' }) {
  return <div className={`rounded-2xl border p-4 shadow ${className}`}>{children}</div>;
}
export function CardHeader({ children }) { return <div className='mb-2'>{children}</div>; }
export function CardContent({ children }) { return <div>{children}</div>; }
export function CardTitle({ children }) { return <div className='font-semibold text-amber-900'>{children}</div>; }
