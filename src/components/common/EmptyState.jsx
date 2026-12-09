import React from 'react';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {Icon && (
        <div className="mb-4 p-3 rounded-xl bg-panel2 border border-line text-ink3">
          <Icon size={22} strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-[13px] font-semibold text-ink">{title}</h3>
      {description && (
        <p className="mt-1.5 text-[12px] text-ink2 max-w-sm leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
