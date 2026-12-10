import React from 'react';
import {
  Check,
  CheckCircle2,
  CircleDot,
  CircleDashed,
  Contrast,
  Flag,
} from 'lucide-react';

const STATUS_CONFIG = {
  done: {
    pillClass: 'bg-emerald-600 text-white',
    Icon: CheckCircle2,
  },
  'in-progress': {
    pillClass: 'bg-sky-500 text-white',
    Icon: CircleDot,
  },
  open: {
    pillClass: 'bg-gray-200/80 text-gray-700',
    Icon: CircleDashed,
  },
  'in-review': {
    pillClass: 'bg-purple-600 text-white',
    Icon: Contrast,
  },
};

const PRIORITY_COLORS = {
  Urgent: 'text-red-600 fill-red-600',
  High: 'text-amber-500 fill-amber-500',
  Normal: 'text-blue-600 fill-blue-600',
  Low: 'text-gray-400 fill-gray-400',
};

export function StatusPill({ status, label }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.open;
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-wide uppercase ${config.pillClass}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}

export function StatusIcon({ status }) {
  if (status === 'done') {
    return (
      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
        <Check className="w-2.5 h-2.5" strokeWidth={3} />
      </span>
    );
  }

  if (status === 'in-progress') {
    return <CircleDot className="w-4 h-4 shrink-0 text-sky-500" />;
  }

  if (status === 'in-review') {
    return <Contrast className="w-4 h-4 shrink-0 text-purple-600" />;
  }

  return <CircleDashed className="w-4 h-4 shrink-0 text-gray-400" />;
}

export function PriorityFlag({ priority }) {
  if (!priority) {
    return <span className="text-gray-400 text-sm">-</span>;
  }

  const flagStyle = PRIORITY_COLORS[priority] || 'text-gray-400';

  return (
    <div className="inline-flex items-center gap-1.5 text-[13px] text-gray-700">
      <Flag className={`w-3.5 h-3.5 ${flagStyle}`} />
      <span>{priority}</span>
    </div>
  );
}
