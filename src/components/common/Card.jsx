export default function Card({ children, className = '', padding = true }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-slate-100 ${padding ? 'p-6' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
