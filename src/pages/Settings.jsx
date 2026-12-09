import React, { useState, useEffect } from 'react';
import { User, Building2, Bell, Palette, Info, Check, Moon } from 'lucide-react';
import Button from '../components/common/Button';

const TABS = [
  { id: 'profile', label: 'User profile', icon: User },
  { id: 'workspace', label: 'Workspace', icon: Building2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'about', label: 'About', icon: Info },
];

function Toggle({ label, description, defaultOn = false, disabled = false }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-line/70 bg-panel2/40 px-3.5 py-3">
      <div className="min-w-0">
        <p className="text-xs font-medium">{label}</p>
        {description && <p className="mt-0.5 text-[11px] text-ink2 leading-relaxed">{description}</p>}
      </div>
      <button
        onClick={() => !disabled && setOn((v) => !v)}
        disabled={disabled}
        className={`w-9 h-5 rounded-full shrink-0 transition-colors relative cursor-pointer ${
          on ? 'bg-cyan/80' : 'bg-line'
        } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
        role="switch"
        aria-checked={on}
        aria-label={label}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-[#062031] transition-all ${on ? 'left-[18px]' : 'left-0.5'}`}
        />
      </button>
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState('profile');
  const [name, setName] = useState('Sarah Mensah');
  const [email, setEmail] = useState('sarah.mensah@acmecorp.com');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 1600);
    return () => clearTimeout(t);
  }, [saved]);

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="grid md:grid-cols-[210px_1fr] gap-5">
        {/* Tabs */}
        <nav className="space-y-1 md:sticky md:top-20 self-start">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-cyan/10 text-cyan border border-cyan/25'
                  : 'text-ink2 border border-transparent hover:text-ink hover:bg-panel2/60'
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </nav>

        {/* Panels */}
        <div className="rounded-xl border border-line bg-panel p-5 space-y-4">
          {tab === 'profile' && (
            <>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal to-cyan/80 text-[#062031] text-lg font-bold flex items-center justify-center">
                  SM
                </div>
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs text-ink2">Compliance Lead · Acme Corp</p>
                </div>
              </div>
              <div className="space-y-3 max-w-sm">
                <div>
                  <label className="block mb-1 text-[11px] text-ink2">Full name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-line bg-panel2/70 px-3 py-2 text-sm outline-none focus:border-cyan/50"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-[11px] text-ink2">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-line bg-panel2/70 px-3 py-2 text-sm outline-none focus:border-cyan/50"
                  />
                </div>
              </div>
              <p className="text-[10px] text-ink2/60">
                Profile changes apply to your user account.
              </p>
              <Button size="sm" onClick={() => setSaved(true)}>
                {saved ? <><Check size={13} /> Saved</> : 'Save profile'}
              </Button>
            </>
          )}

          {tab === 'workspace' && (
            <>
              <div className="space-y-2">
                {[
                  ['Workspace', 'Acme Corp — HQ'],
                  ['Members', '12 users'],
                  ['Documents stored', '3 in knowledge base'],
                  ['Knowledge base', 'Amazon Bedrock'],
                  ['Plan', 'Enterprise'],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between rounded-lg border border-line/70 bg-panel2/40 px-3.5 py-2.5">
                    <span className="text-xs text-ink2">{k}</span>
                    <span className="text-xs font-mono text-ink">{v}</span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-ink2/60">
                Multi-tenant access management is intentionally out of scope for the frontend and will be handled by the backend.
              </p>
            </>
          )}

          {tab === 'notifications' && (
            <div className="space-y-2">
              <Toggle label="Processing complete" description="Notify when a document finishes indexing." defaultOn />
              <Toggle label="New document shared" description="Notify when a colleague adds a document to the workspace." defaultOn />
              <Toggle label="Assistant mentions" description="Daily digest of unanswered suggested questions." />
              <Toggle label="Weekly digest" description="Summary of document and analysis activity." defaultOn />
            </div>
          )}

          {tab === 'appearance' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-cyan/25 bg-cyan/[0.05] px-3.5 py-3">
                <div className="flex items-center gap-2.5">
                  <Moon size={14} className="text-cyan" />
                  <div>
                    <p className="text-xs font-medium">Dark theme</p>
                    <p className="text-[11px] text-ink2">DocPilot AI is designed for the dark navy interface.</p>
                  </div>
                </div>
                <span className="rounded-md bg-teal/10 border border-teal/30 px-2 py-0.5 text-[10px] text-teal">Active</span>
              </div>
              <Toggle label="Reduce motion" description="Minimise transitions and animated indicators." />
              <Toggle label="Compact density" description="Tighter spacing in tables and lists." />
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-4">
              <div>
                <p className="text-lg font-semibold">
                  DocPilot <span className="text-cyan">AI</span>
                </p>
                <p className="text-xs text-ink2 mt-1">Your documents. One intelligent assistant.</p>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between rounded-lg border border-line/70 bg-panel2/40 px-3.5 py-2.5">
                  <span className="text-ink2">Version</span><span className="font-mono">1.0.0</span>
                </div>
                <div className="flex justify-between rounded-lg border border-line/70 bg-panel2/40 px-3.5 py-2.5">
                  <span className="text-ink2">AI engine</span>
                  <span className="font-mono text-teal">Amazon Bedrock</span>
                </div>
                <div className="flex justify-between rounded-lg border border-line/70 bg-panel2/40 px-3.5 py-2.5">
                  <span className="text-ink2">Knowledge base</span>
                  <span className="font-mono text-teal">Bedrock Knowledge Bases</span>
                </div>
                <div className="flex justify-between rounded-lg border border-line/70 bg-panel2/40 px-3.5 py-2.5">
                  <span className="text-ink2">Storage</span>
                  <span className="font-mono">Amazon S3</span>
                </div>
              </div>
              <p className="text-[11px] text-ink2 leading-relaxed">
                DocPilot AI grounds every answer in your own documents. Responses cite the pages
                they were retrieved from, so you can verify anything the assistant tells you.
              </p>
              <p className="text-[11px] text-ink2/70">
                Security: documents are encrypted in transit and at rest. No credentials are stored in the browser.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
