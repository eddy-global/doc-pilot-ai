import React from 'react';

export default function SuggestedPrompts({ prompts, onSelect }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {prompts.map((p, i) => (
        <button
          key={i}
          onClick={() => onSelect(p)}
          className="group text-left rounded-xl border border-line bg-panel px-3.5 py-3 hover:border-line2 hover:bg-panel2 transition-all cursor-pointer"
        >
          <span className="text-[12px] text-ink2 group-hover:text-ink leading-relaxed">{p}</span>
        </button>
      ))}
    </div>
  );
}
