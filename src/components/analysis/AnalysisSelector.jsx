import React from 'react';
import {
  FileText, Lightbulb, ShieldAlert, CheckSquare, CalendarClock, Tags,
  HelpCircle, GitCompareArrows, FileStack,
} from 'lucide-react';
import { analysisTypes } from '../../data/mockAnalysis';

const ICONS = {
  FileText, Lightbulb, ShieldAlert, CheckSquare, CalendarClock, Tags, HelpCircle, GitCompareArrows,
};

export default function AnalysisSelector({ value, onChange, documents, docA, docB, onDocA, onDocB }) {
  const isComparison = value === 'comparison';
  const readyDocs = documents.filter((d) => d.status === 'ready');

  const selectCls =
    'w-full rounded-lg border border-line bg-panel2/70 px-3 py-2 text-sm text-ink outline-none focus:border-cyan/50 transition-colors cursor-pointer';

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-[10px] uppercase tracking-wider text-ink2/70 font-medium">
          {isComparison ? 'Select two documents' : 'Select a document'}
        </p>
        {isComparison ? (
          <div className="grid sm:grid-cols-2 gap-2">
            <div>
              <label className="block mb-1 text-[11px] text-ink2">Document A</label>
              <select className={selectCls} value={docA || ''} onChange={(e) => onDocA(e.target.value)}>
                <option value="" disabled>Choose…</option>
                {readyDocs.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block mb-1 text-[11px] text-ink2">Document B</label>
              <select className={selectCls} value={docB || ''} onChange={(e) => onDocB(e.target.value)}>
                <option value="" disabled>Choose…</option>
                {readyDocs.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
          </div>
        ) : (
          <select className={selectCls} value={docA || ''} onChange={(e) => onDocA(e.target.value)}>
            <option value="" disabled>Choose a document…</option>
            {documents.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} {d.status !== 'ready' ? `(status: ${d.status})` : ''}
              </option>
            ))}
          </select>
        )}
        <p className="mt-2 flex items-start gap-1.5 text-[10px] text-ink2/70">
          <FileStack size={11} className="shrink-0 mt-0.5" />
          {isComparison
            ? 'Comparison uses fully processed documents. Documents still processing are not listed.'
            : 'Analyses run against processed content; results are more complete once a document reaches "Ready".'}
        </p>
      </div>

      <div>
        <p className="mb-2 text-[10px] uppercase tracking-wider text-ink2/70 font-medium">Analysis operation</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {analysisTypes.map(({ id, label, icon, description }) => {
            const Icon = ICONS[icon] || FileText;
            const active = value === id;
            return (
              <button
                key={id}
                onClick={() => onChange(id)}
                className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-cyan/50 bg-cyan/[0.07] shadow-[0_0_18px_rgba(22,199,220,0.08)]'
                    : 'border-line bg-panel hover:border-cyan/30'
                }`}
              >
                <Icon size={15} className={active ? 'text-cyan shrink-0 mt-0.5' : 'text-ink2 shrink-0 mt-0.5'} />
                <span className="min-w-0">
                  <span className={`block text-xs font-medium ${active ? 'text-cyan' : 'text-ink'}`}>{label}</span>
                  <span className="block mt-0.5 text-[10px] text-ink2 leading-relaxed">{description}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
