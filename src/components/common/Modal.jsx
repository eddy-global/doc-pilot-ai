import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, footer, width = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadein"
      onClick={onClose}
    >
      <div
        className={`w-full ${width} bg-panel border border-line rounded-2xl shadow-2xl`}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
          <h3 className="text-[13px] font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-ink3 hover:text-ink hover:bg-panel2 cursor-pointer transition-colors"
          >
            <X size={15} />
          </button>
        </div>
        <div className="px-5 py-4 text-[13px]">{children}</div>
        {footer && (
          <div className="px-5 py-3.5 border-t border-line flex justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
