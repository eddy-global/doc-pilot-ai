import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import FileTypeIcon from '../common/FileTypeIcon';

export default function SourceCitation({ source }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      onClick={() => setExpanded(v => !v)}
      className="w-full text-left rounded-xl border border-line bg-panel2/50 hover:border-line2 transition-colors cursor-pointer px-3 py-2"
    >
      <div className="flex items-center gap-2">
        <FileTypeIcon fileName={source.documentName} size={12} />
        <span className="text-[11px] text-ink2 truncate flex-1">{source.documentName}</span>
        {source.page != null && (
          <span className="shrink-0 rounded-md bg-accent/10 border border-accent/20 px-1.5 py-0.5 text-[10px] text-accent font-mono">
            p.{source.page}
          </span>
        )}
        <ChevronRight size={11} className={`shrink-0 text-ink3 transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </div>
      {expanded && source.excerpt && (
        <p className="mt-2 text-[11px] leading-relaxed text-ink2 border-l-2 border-accent/30 pl-2.5">
          {source.excerpt}
        </p>
      )}
    </button>
  );
}
