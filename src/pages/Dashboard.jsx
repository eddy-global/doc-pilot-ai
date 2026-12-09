import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileText, CheckCircle2, Loader2, Sparkles, UploadCloud,
  ArrowRight, MessageSquareText, Activity, Bot, TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import LoadingState from '../components/common/LoadingState';
import StatusBadge from '../components/common/StatusBadge';
import FileTypeIcon from '../components/common/FileTypeIcon';
import Button from '../components/common/Button';
import { formatBytes, formatDate, formatRelative } from '../utils/format';

const PROMPTS = [
  'Summarise the latest uploaded report.',
  'What are the most important findings in our reports?',
  'Find documents relating to company policies.',
  'Compare our latest proposals.',
];

export default function Dashboard() {
  const { documents, conversations, loading } = useApp();
  const navigate = useNavigate();

  if (loading) return (
    <div className="p-6 max-w-6xl mx-auto">
      <LoadingState label="Loading your workspace…" rows={4} />
    </div>
  );

  const stats = [
    { label: 'Total Documents',  value: documents.length,                                           icon: FileText,         color: 'text-accent' },
    { label: 'Processed',        value: documents.filter(d => d.status === 'ready').length,         icon: CheckCircle2,     color: 'text-success' },
    { label: 'Processing',       value: documents.filter(d => ['processing','uploaded'].includes(d.status)).length, icon: Loader2, color: 'text-warn' },
    { label: 'Conversations',    value: conversations.length,                                        icon: MessageSquareText,color: 'text-accent2' },
  ];

  const recent = [...documents]
    .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
    .slice(0, 5);

  const activity = [
    { icon: Activity,   text: 'Cloud Security Report.pdf indexed — 128 chunks ready.',   time: '25 min ago' },
    { icon: TrendingUp, text: 'Risk analysis completed on Vendor Assessment Report.',      time: '2 h ago' },
    { icon: Bot,        text: 'Assistant answered 3 questions on Product Strategy Q3.',   time: '4 h ago' },
    { icon: UploadCloud,text: 'Q4 Marketing Budget.xlsx uploaded and queued.',             time: '1 d ago' },
  ];

  return (
    <div className="p-5 md:p-6 max-w-6xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pt-1">
        <div>
          <h2 className="text-[22px] font-semibold tracking-tight">Welcome back, Sarah.</h2>
          <p className="mt-1 text-[13px] text-ink2">Your knowledge library is ready to explore.</p>
        </div>
        <Button onClick={() => navigate('/documents')}>
          <UploadCloud size={14} /> Upload Document
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-xl border border-line bg-panel p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] text-ink2 font-medium">{label}</p>
              <Icon size={14} className={color} />
            </div>
            <p className="text-[26px] font-semibold tracking-tight">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-4">

        {/* Recent documents */}
        <section className="lg:col-span-3 rounded-xl border border-line bg-panel overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-line">
            <h3 className="text-[13px] font-semibold">Recent Documents</h3>
            <Link to="/documents" className="flex items-center gap-1 text-[12px] text-accent hover:underline">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div>
            {recent.length === 0 ? (
              <p className="px-4 py-6 text-[12px] text-ink2 text-center">No documents yet.</p>
            ) : recent.map((doc, i) => (
              <Link
                key={doc.id}
                to={`/documents/${doc.id}`}
                className={`flex items-center gap-3 px-4 py-3 hover:bg-panel2/60 transition-colors ${i < recent.length - 1 ? 'border-b border-line/50' : ''}`}
              >
                <FileTypeIcon fileName={doc.name} size={14} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium truncate">{doc.name}</p>
                  <p className="text-[11px] text-ink2 mt-0.5">
                    {doc.fileType.toUpperCase()} · {formatBytes(doc.size)} · {formatDate(doc.uploadDate)}
                  </p>
                </div>
                <StatusBadge status={doc.status} />
              </Link>
            ))}
          </div>
        </section>

        {/* Activity */}
        <section className="lg:col-span-2 rounded-xl border border-line bg-panel overflow-hidden">
          <div className="px-4 py-3 border-b border-line">
            <h3 className="text-[13px] font-semibold">Recent Activity</h3>
          </div>
          <ul>
            {activity.map((a, i) => (
              <li key={i} className={`flex gap-3 px-4 py-3 ${i < activity.length - 1 ? 'border-b border-line/50' : ''}`}>
                <div className="mt-0.5 p-1.5 rounded-lg bg-panel2 border border-line shrink-0">
                  <a.icon size={12} className="text-ink3" />
                </div>
                <div>
                  <p className="text-[12px] text-ink2 leading-relaxed">{a.text}</p>
                  <p className="text-[11px] text-ink3 mt-0.5">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Assistant CTA */}
      <section className="rounded-xl border border-accent/20 bg-accent/[0.03] p-5 md:p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
            <Sparkles size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] font-semibold">Ask DocPilot Assistant</h3>
            <p className="mt-1 text-[12px] text-ink2 leading-relaxed max-w-lg">
              Get grounded answers with citations, run analysis, compare documents and surface insights across your entire knowledge library.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROMPTS.map(p => (
                <Link
                  key={p}
                  to="/assistant"
                  state={{ prompt: p }}
                  className="rounded-lg border border-line bg-panel px-3 py-1.5 text-[12px] text-ink2 hover:text-ink hover:border-line2 transition-colors"
                >
                  {p}
                </Link>
              ))}
            </div>
            <Link to="/assistant" className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-accent hover:underline">
              Open AI Assistant <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
