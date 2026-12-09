import React from 'react';
import { GitCompareArrows, Equal, Diff, ThumbsUp } from 'lucide-react';

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-xl border border-line bg-panel overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-line bg-panel2/40">
        <Icon size={14} className="text-cyan" />
        <h4 className="text-xs font-semibold uppercase tracking-wider">{title}</h4>
      </div>
      <div className="px-4 py-3.5 text-sm">{children}</div>
    </section>
  );
}

export default function DocumentComparison({ result, docAName, docBName }) {
  if (!result) return null;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-3 px-4 py-5 rounded-xl border border-cyan/25 bg-gradient-to-br from-cyan/[0.06] to-transparent">
        <div className="text-center min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-ink2/70">Document A</p>
          <p className="mt-1 text-xs font-medium truncate">{docAName}</p>
        </div>
        <GitCompareArrows size={18} className="text-cyan shrink-0" />
        <div className="text-center min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-ink2/70">Document B</p>
          <p className="mt-1 text-xs font-medium truncate">{docBName}</p>
        </div>
      </div>

      <Section icon={GitCompareArrows} title="Comparison">
        <p className="text-[13px] leading-relaxed text-ink">{result.comparison}</p>
      </Section>

      <Section icon={Equal} title="Similarities">
        <ul className="space-y-2">
          {result.similarities.map((s, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] text-ink2 leading-relaxed">
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section icon={Diff} title="Differences">
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-line text-[10px] uppercase tracking-wider text-ink2/70 bg-panel2/50">
                <th className="px-3 py-2 font-medium">Topic</th>
                <th className="px-3 py-2 font-medium">Document A</th>
                <th className="px-3 py-2 font-medium">Document B</th>
              </tr>
            </thead>
            <tbody>
              {result.differences.map((d, i) => (
                <tr key={i} className="border-b border-line/50">
                  <td className="px-3 py-2.5 text-cyan font-medium whitespace-nowrap">{d.topic}</td>
                  <td className="px-3 py-2.5 text-ink2">{d.a}</td>
                  <td className="px-3 py-2.5 text-ink2">{d.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section icon={ThumbsUp} title="Recommendations">
        <ul className="space-y-2">
          {result.recommendations.map((r, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] text-ink2 leading-relaxed">
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-cyan/60 shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
