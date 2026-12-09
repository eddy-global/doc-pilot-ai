import React from 'react';
import { FileText, FileSpreadsheet, File as FileIcon } from 'lucide-react';

const TYPE_MAP = {
  pdf:  { Icon: FileText,        color: '#7c6af7' },
  docx: { Icon: FileIcon,        color: '#5b9af8' },
  doc:  { Icon: FileIcon,        color: '#5b9af8' },
  xlsx: { Icon: FileSpreadsheet, color: '#34d399' },
  pptx: { Icon: FileIcon,        color: '#f59e0b' },
  txt:  { Icon: FileIcon,        color: '#8a8a9a' },
};

export default function FileTypeIcon({ fileName, size = 15 }) {
  const ext  = (fileName || '').split('.').pop().toLowerCase();
  const type = TYPE_MAP[ext] || { Icon: FileIcon, color: '#8a8a9a' };
  const { Icon } = type;
  return (
    <div
      className="flex items-center justify-center rounded-lg border shrink-0"
      style={{
        width:       size + 10,
        height:      size + 10,
        color:       type.color,
        borderColor: `${type.color}30`,
        background:  `${type.color}12`,
      }}
    >
      <Icon size={size} />
    </div>
  );
}
