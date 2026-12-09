import React from 'react';

export default function LoadingState({ label = 'Loading…', rows = 3, className = '' }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`} aria-busy="true">
      {label && <p className="text-[12px] text-ink2 mb-1">{label}</p>}
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-12 rounded-xl bg-panel border border-line animate-pulse"
          style={{ animationDelay: `${i * 100}ms` }}
        />
      ))}
    </div>
  );
}
