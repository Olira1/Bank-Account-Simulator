import { useEffect, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const ICONS = {
  success: <CheckCircle className="w-5 h-5 text-green-500" />,
  error:   <XCircle    className="w-5 h-5 text-red-500"   />,
  warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
  info:    <Info        className="w-5 h-5 text-blue-500"  />,
};

const BORDER = {
  success: 'border-l-4 border-green-500',
  error:   'border-l-4 border-red-500',
  warning: 'border-l-4 border-amber-500',
  info:    'border-l-4 border-blue-500',
};

// ── Singleton reference ───────────────────────────────────────────────────────
let _counter = 0;
let _setToasts = null;

export function showToast(message, type = 'success') {
  if (_setToasts) {
    _counter += 1;
    const id = `toast-${Date.now()}-${_counter}`;
    _setToasts((prev) => [...prev, { id, message, type }]);
  }
}

// ── Provider — mount once in main.jsx ────────────────────────────────────────
export function ToastProvider() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    _setToasts = setToasts;
    return () => { _setToasts = null; };
  }, []);

  const remove = useCallback(
    (id) => setToasts((prev) => prev.filter((t) => t.id !== id)),
    []
  );

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed top-5 right-5 z-50 flex flex-col gap-3 w-80 max-w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onClose={() => remove(t.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 p-4 rounded-xl shadow-lg bg-white
        ${BORDER[toast.type] || BORDER.info} animate-fade-in`}
    >
      <span className="mt-0.5 shrink-0">{ICONS[toast.type] || ICONS.info}</span>
      <p className="flex-1 text-sm text-slate-700 leading-snug">{toast.message}</p>
      <button
        onClick={onClose}
        aria-label="Dismiss"
        className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
