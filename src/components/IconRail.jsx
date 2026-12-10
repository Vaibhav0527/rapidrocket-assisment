import React from 'react';
import {
  MessageSquareText,
  Users,
  BarChart3,
  Signature,
  Grip,
} from 'lucide-react';

const RAIL_ITEMS = [
  { id: 'chat', icon: MessageSquareText, label: 'Chat' },
  { id: 'teams', icon: Users, label: 'Teams' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'docs', icon: Signature, label: 'Whiteboard' },
  { id: 'apps', icon: Grip, label: 'Apps' },
];

export function IconRail({ activeItem, onSelect }) {
  return (
    <aside className="w-12 bg-[#0b0b0e] flex flex-col items-center py-3 gap-4 shrink-0 select-none">
      {/* Brand Logo */}
      <button
        onClick={() => onSelect('home')}
        title="Home"
        className="w-8 h-8 rounded-xl bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-400 flex items-center justify-center shadow-md shadow-rose-500/30 cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        >
          <path d="M6 10c0 3.3 2.7 6 6 6s6-2.7 6-6" />
        </svg>
      </button>

      {/* Navigation Icons */}
      <nav className="flex flex-col items-center gap-2 mt-1">
        {RAIL_ITEMS.map(({ id, icon: Icon, label }) => {
          const isActive = activeItem === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              title={label}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
