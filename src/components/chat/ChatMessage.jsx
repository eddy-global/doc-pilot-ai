import React, { useState } from 'react';
import { Check, Copy, ThumbsUp, ThumbsDown, Bot } from 'lucide-react';
import { renderMarkdown } from '../../utils/markdown';
import { formatTime } from '../../utils/format';
import SourceCitation from './SourceCitation';

export default function ChatMessage({ message, onFollowUp }) {
  const isUser = message.role === 'user';
  const [copied, setCopied]   = useState(false);
  const [vote,   setVote]     = useState(null);
  const [thanks, setThanks]   = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* unavailable */ }
  };

  if (isUser) return (
    <div className="flex justify-end animate-fadein">
      <div className="max-w-[80%]">
        <div className="rounded-2xl rounded-br-sm bg-accent/15 border border-accent/20 px-4 py-2.5 text-[13px] leading-relaxed">
          {message.content}
        </div>
        <p className="mt-1 text-[10px] text-ink3 text-right">{formatTime(message.createdAt)}</p>
      </div>
    </div>
  );

  return (
    <div className="flex gap-2.5 animate-fadein">
      <div className="w-7 h-7 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5 border border-accent/20">
        <Bot size={14} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[12px] font-semibold text-ink">DocPilot Assistant</span>
          <span className="text-[10px] text-ink3">{formatTime(message.createdAt)}</span>
        </div>

        <div className={`chat-prose text-[13px] leading-relaxed rounded-2xl rounded-tl-sm px-4 py-3 border ${
          message.isError
            ? 'bg-danger/5 border-danger/20 text-danger'
            : 'bg-panel border-line'
        }`}>
          {renderMarkdown(message.content)}
        </div>

        {message.sources?.length > 0 && (
          <div className="mt-2.5 space-y-1.5">
            <p className="text-[10px] uppercase tracking-wider text-ink3 font-medium">
              Sources · {message.sources.length}
            </p>
            {message.sources.map((s, i) => (
              <SourceCitation key={i} source={s} />
            ))}
          </div>
        )}

        {message.followUps?.length > 0 && !message.isError && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {message.followUps.map((f, i) => (
              <button
                key={i}
                onClick={() => onFollowUp?.(f)}
                className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ink2 hover:text-ink hover:border-line2 transition-colors cursor-pointer"
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-1.5 flex items-center gap-0.5">
          <button onClick={copy} className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-ink3 hover:text-ink hover:bg-panel2 cursor-pointer transition-colors">
            {copied ? <Check size={11} className="text-success" /> : <Copy size={11} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={() => { setVote('up'); setThanks(true); setTimeout(() => setThanks(false), 1500); }}
            className={`p-1.5 rounded-lg cursor-pointer transition-colors ${vote === 'up' ? 'text-success' : 'text-ink3 hover:text-ink hover:bg-panel2'}`}
          >
            <ThumbsUp size={11} />
          </button>
          <button
            onClick={() => { setVote('down'); setThanks(true); setTimeout(() => setThanks(false), 1500); }}
            className={`p-1.5 rounded-lg cursor-pointer transition-colors ${vote === 'down' ? 'text-warn' : 'text-ink3 hover:text-ink hover:bg-panel2'}`}
          >
            <ThumbsDown size={11} />
          </button>
          {thanks && <span className="text-[10px] text-ink3 ml-1">Thanks for the feedback</span>}
        </div>
      </div>
    </div>
  );
}
