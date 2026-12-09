import React from 'react';

/**
 * Minimal Markdown renderer for chat messages.
 * Supports: **bold**, `inline code`, fenced code blocks,
 * bullet lists ("- "), headings ("### ") and paragraphs.
 * Returns an array of React elements.
 */
function renderInline(text, keyBase) {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let match;
  let i = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={`${keyBase}-b${i}`}>{token.slice(2, -2)}</strong>);
    } else {
      parts.push(<code key={`${keyBase}-c${i}`}>{token.slice(1, -1)}</code>);
    }
    last = match.index + token.length;
    i += 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function renderMarkdown(content) {
  if (!content) return null;
  const blocks = [];
  const segments = content.split(/```/);
  segments.forEach((segment, segIndex) => {
    if (segIndex % 2 === 1) {
      // Fenced code block
      blocks.push(
        <pre key={`pre-${segIndex}`}>
          <code>{segment.replace(/^\w+\n/, '')}</code>
        </pre>
      );
      return;
    }
    const lines = segment.split('\n');
    let list = null;
    let listKey = 0;
    const flushList = () => {
      if (list) {
        blocks.push(<ul key={`ul-${segIndex}-${listKey}`}>{list}</ul>);
        list = null;
      }
    };
    lines.forEach((line, li) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('- ')) {
        if (!list) list = [];
        list.push(
          <li key={`li-${segIndex}-${li}`}>{renderInline(trimmed.slice(2), `li${li}`)}</li>
        );
      } else if (trimmed === '') {
        flushList();
      } else if (trimmed.startsWith('### ')) {
        flushList();
        blocks.push(
          <p key={`h-${segIndex}-${li}`} className="font-semibold mt-2 text-[15px]">
            {renderInline(trimmed.slice(4), `h${li}`)}
          </p>
        );
      } else {
        flushList();
        blocks.push(
          <p key={`p-${segIndex}-${li}`}>{renderInline(trimmed, `p${li}`)}</p>
        );
      }
    });
    flushList();
  });
  return blocks;
}
