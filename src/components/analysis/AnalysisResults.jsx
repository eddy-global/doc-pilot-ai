import React from 'react';
import { Lightbulb, ShieldAlert, ThumbsUp, ListChecks, CalendarClock, Tags, HelpCircle, FileText } from 'lucide-react';

function Section({ icon: Icon, title, children, accent = 'cyan' }) {
  return (
    <section className="rounded-xl border border-line bg-panel overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-line bg-panel2/40">
        <Icon size={14} className={accent === 'cyan' ? 'text-cyan' : 'text-teal'} />
        <h4 className="text-xs font-semibold uppercase tracking-wider">{title}</h4>
      </div>
      <div className="px-4 py-3.5 text-sm">{children}</div>
    </section>
  );
}

function BulletList({ items, tone = 'ink2' }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => {
        if (typeof item === 'string') {
          return (
            <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-ink2">
              <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-cyan/60 shrink-0" />
              <span>{item}</span>
            </li>
          );
        }
        return (
          <li key={i} className="rounded-lg bg-panel2/50 border border-line/70 px-3 py-2.5">
            <span className={`inline-block rounded-md px-1.5 py-0.5 text-[10px] font-semibold border mb-1.5 ${
              item.level === 'High' ? 'text-red-300 bg-red-500/10 border-red-500/30'
              : item.level === 'Medium' ? 'text-amber-300 bg-amber-400/10 border-amber-400/30'
              : 'text-teal bg-teal/10 border-teal/30'
            }`}>
              {item.level} risk
            </span>
            <p className="text-[13px] text-ink leading-relaxed">{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

export default function AnalysisResults({ result, documentName }) {
  const r = result;
  if (!r) return null;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-cyan/25 bg-gradient-to-br from-cyan/[0.06] to-transparent px-4 py-4">
        <p className="text-[10px] uppercase tracking-wider text-cyan/80 font-medium">{r.title}</p>
        <p className="mt-1.5 text-xs text-ink2">{documentName ? `Analysis of ${documentName}` : ''}</p>
        <p className="mt-2.5 text-[13px] leading-relaxed text-ink">{r.summary}</p>
      </div>

      {r.keyFindings && (
        <Section icon={Lightbulb} title="Key findings">
          <BulletList items={r.keyFindings} />
        </Section>
      )}

      {r.risks && (
        <Section icon={ShieldAlert} title="Risks">
          <BulletList items={r.risks} />
        </Section>
      )}

      {r.recommendations && (
        <Section icon={ThumbsUp} title="Recommendations" accent="teal">
          <BulletList items={r.recommendations} />
        </Section>
      )}

      {r.actionItems && (
        <Section icon={ListChecks} title="Action items">
          <ul className="space-y-2">
            {r.actionItems.map((item, i) => (
              <li key={i} className="rounded-lg bg-panel2/50 border border-line/70 px-3 py-2.5 flex flex-wrap items-center gap-2">
                <span className="text-[13px] text-ink flex-1 min-w-[200px]">{item.text}</span>
                <span className="rounded-md bg-cyan/10 border border-cyan/25 px-1.5 py-0.5 text-[10px] text-cyan">{item.owner}</span>
                <span className="rounded-md bg-panel border border-line px-1.5 py-0.5 text-[10px] text-ink2 font-mono">{item.due}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {r.dates && (
        <Section icon={CalendarClock} title="Important dates">
          <ul className="space-y-2">
            {r.dates.map((d, i) => (
              <li key={i} className="rounded-lg bg-panel2/50 border border-line/70 px-3 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-cyan">{d.date}</span>
                  <span className="text-[10px] text-ink2/70">{d.source}</span>
                </div>
                <p className="mt-1 text-[13px] text-ink2 leading-relaxed">{d.description}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {r.entities && (
        <Section icon={Tags} title="Entities">
          <div className="space-y-3">
            {r.entities.map((group) => (
              <div key={group.type}>
                <p className="text-[10px] uppercase tracking-wider text-ink2/70 mb-1.5">{group.type}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.values.map((v, i) => (
                    <span key={i} className="rounded-full border border-line bg-panel2/60 px-2.5 py-1 text-[11px] text-ink2">{v}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {r.questions && (
        <Section icon={HelpCircle} title="Questions to ask">
          <ol className="space-y-2">
            {r.questions.map((q, i) => (
              <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-ink2">
                <span className="shrink-0 w-5 h-5 rounded-full bg-cyan/10 border border-cyan/25 text-cyan text-[10px] font-mono flex items-center justify-center mt-0.5">{i + 1}</span>
                {q}
              </li>
            ))}
          </ol>
        </Section>
      )}

      {r.sources && (
        <Section icon={FileText} title="Source references" accent="teal">
          <p className="px-3 py-2 text-[11px] text-ink2">Source references — each citation links to the document page it was retrieved from.</p>
        </Section>
      )}
    </div>
  );
}
