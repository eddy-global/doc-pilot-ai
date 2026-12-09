import React from 'react';
import { Link } from 'react-router-dom';
import { MoreVertical, FolderOpen, Pencil, Trash2, Eye } from 'lucide-react';
import FileTypeIcon from '../common/FileTypeIcon';
import StatusBadge from '../common/StatusBadge';
import { formatBytes, formatDate } from '../../utils/format';

export default function DocumentCard({ doc, onRename, onRemove }) {
  return (
    <div
      data-doc={doc.id}
      className="group relative rounded-xl border border-line bg-panel p-4 hover:border-cyan/40 transition-all hover:shadow-[0_0_24px_rgba(22,199,220,0.07)]"
    >
      <div className="flex items-start gap-3">
        <FileTypeIcon fileName={doc.name} size={20} />
        <div className="min-w-0 flex-1">
          <Link
            to={`/documents/${doc.id}`}
            className="block text-sm font-medium truncate hover:text-cyan transition-colors"
            title={doc.name}
          >
            {doc.name}
          </Link>
          <p className="mt-1 text-[11px] text-ink2">
            {formatBytes(doc.size)} · {doc.pages ? `${doc.pages} pages` : 'pages unknown'} · {formatDate(doc.uploadDate)}
          </p>
        </div>
      </div>
      <div className="mt-3.5 flex items-center justify-between">
        <StatusBadge status={doc.status} />
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            to={`/documents/${doc.id}`}
            className="p-1.5 rounded-md text-ink2 hover:text-cyan hover:bg-panel2 cursor-pointer"
            title="Open workspace"
          >
            <Eye size={14} />
          </Link>
          <button
            onClick={() => onRename(doc)}
            className="p-1.5 rounded-md text-ink2 hover:text-cyan hover:bg-panel2 cursor-pointer"
            title="Rename"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onRemove(doc)}
            className="p-1.5 rounded-md text-ink2 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
            title="Remove"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
