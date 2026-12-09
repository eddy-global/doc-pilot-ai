import React, { useState, useMemo, useCallback } from 'react';
import {
  ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2, Download, RotateCw,
} from 'lucide-react';
import { mockDocumentExcerpts } from '../../data/mockDocuments';
import { formatDate, formatBytes } from '../../utils/format';

/**
 * Document viewer. Renders a page-by-page view of the extracted content.
 * When the storage service is connected, this component can be swapped for a
 * PDF.js viewer over the stored original.
 */
export default function DocumentPreview({ document: doc }) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const excerpts = useMemo(() => mockDocumentExcerpts[doc?.id] || [], [doc?.id]);
  const totalPages = doc?.pages || excerpts.length || 1;

  const pageExcerpt = excerpts.find((e) => e.page === page) || excerpts[0];

  const downloadDocument = useCallback(() => {
    const lines = [
      doc.name,
      '='.repeat(doc.name.length),
      '',
      `Document ID: ${doc.id}`,
      `File type: ${doc.fileType?.toUpperCase()}`,
      `File size: ${formatBytes(doc.size)}`,
      `Pages: ${doc.pages ?? '—'}`,
      `Uploaded: ${formatDate(doc.uploadDate)}`,
      `Processing status: ${doc.status}`,
      '',
      '— Extracted content —',
      '',
      ...excerpts.map((e) => `[Page ${e.page}]\n${e.excerpt}\n`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.name.replace(/\.[^.]+$/, '') + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [doc, excerpts]);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-line bg-panel/80 rounded-t-xl">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
          className="p-1.5 rounded-md text-ink2 hover:text-ink hover:bg-panel2 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Previous page"
        >
          <ChevronLeft size={15} />
        </button>
        <span className="text-[11px] text-ink2 font-mono px-1">
          Page {page} / {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages}
          className="p-1.5 rounded-md text-ink2 hover:text-ink hover:bg-panel2 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Next page"
        >
          <ChevronRight size={15} />
        </button>

        <div className="w-px h-5 bg-line mx-1.5" />

        <button
          onClick={() => setZoom((z) => Math.max(60, z - 10))}
          className="p-1.5 rounded-md text-ink2 hover:text-ink hover:bg-panel2 cursor-pointer"
          aria-label="Zoom out"
        >
          <ZoomOut size={15} />
        </button>
        <span className="text-[11px] text-ink2 w-9 text-center font-mono">{zoom}%</span>
        <button
          onClick={() => setZoom((z) => Math.min(160, z + 10))}
          className="p-1.5 rounded-md text-ink2 hover:text-ink hover:bg-panel2 cursor-pointer"
          aria-label="Zoom in"
        >
          <ZoomIn size={15} />
        </button>
        <button
          onClick={() => setZoom(100)}
          className="p-1.5 rounded-md text-ink2 hover:text-ink hover:bg-panel2 cursor-pointer"
          aria-label="Reset zoom"
        >
          <RotateCw size={14} />
        </button>

        <div className="flex-1" />

        <button
          onClick={downloadDocument}
          className="flex items-center gap-1.5 rounded-md bg-panel2 border border-line px-2.5 py-1.5 text-[11px] text-ink2 hover:text-cyan hover:border-cyan/40 transition-colors cursor-pointer"
          title="Download document"
        >
          <Download size={12} /> Download
        </button>
      </div>

      {/* Page canvas */}
      <div className="flex-1 overflow-auto bg-[#050f1e] p-4 md:p-6 flex items-start justify-center min-h-0">
        <div
          className="bg-white text-slate-800 rounded-sm shadow-2xl overflow-hidden flex flex-col"
          style={{ width: `${(zoom / 100) * 620}px`, maxWidth: '100%', transition: 'width .15s ease' }}
        >
          {/* Page header */}
          <div className="px-8 pt-6 pb-2 border-b border-slate-200 flex items-baseline justify-between">
            <p className="text-[10px] tracking-widest text-slate-400 uppercase">{doc?.name}</p>
            <p className="text-[10px] text-slate-400">{page} of {totalPages}</p>
          </div>
          <div className="px-8 py-6 space-y-3.5 font-serif flex-1">
            {pageExcerpt && (
              <p className="text-[13px] leading-[1.9] text-slate-700 first-letter:text-4xl first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:font-bold">
                {pageExcerpt.excerpt}
              </p>
            )}
            <p className="text-[13px] leading-[1.9] text-slate-600">
              {Array.from({ length: 3 }).map((_, i) => (
                <span key={i} className="block">
                  {['Organisational responsibilities are defined per function, with escalation paths documented for each control area. Measurable targets are reviewed on the agreed cycle, and exceptions require recorded approval.', 'Where obligations overlap between teams, the primary owner is named in the register, and supporting owners contribute evidence at each review point. Any deviation is tracked to closure.', 'The provisions on this page form part of the wider framework referenced throughout the knowledge library, and apply in combination with the commitments summarised in the preceding sections.'][i]}
                </span>
              ))}
            </p>
          </div>
          <div className="px-8 py-3 border-t border-slate-200 text-center">
            <p className="text-[9px] text-slate-400">{doc?.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
