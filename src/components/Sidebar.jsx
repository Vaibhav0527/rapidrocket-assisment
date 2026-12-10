import React from 'react';
import {
  Plus,
  ChevronDown,
  CornerUpLeft,
  MessageSquareText,
  UserCheck,
  MoreHorizontal,
  Pencil,
  Palette,
  Globe,
  Hash,
} from 'lucide-react';
import { SPACES, CHANNELS, PEOPLE } from '../data/mockData';
import { Avatar } from './Avatar';

const SPACE_ICONS = {
  pen: Pencil,
  megaphone: Palette,
  globe: Globe,
  palette: Palette,
};

const DIRECT_MESSAGES = [
  PEOPLE.joey,
  PEOPLE.zeb,
  PEOPLE.brendan,
  PEOPLE.olga,
  PEOPLE.ricardo,
];

function SolidInboxIcon() {
  return (
    <svg viewBox="0 0 20 20" className="w-4 h-4 text-gray-900 shrink-0" fill="currentColor">
      <path d="M3.5 3A1.5 1.5 0 0 0 2 4.5v11A1.5 1.5 0 0 0 3.5 17h13a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 16.5 3h-13Zm0 1.5h13v6.5h-3.1a1 1 0 0 0-.9.55l-.45.9a1 1 0 0 1-.9.55h-2.3a1 1 0 0 1-.9-.55l-.45-.9a1 1 0 0 0-.9-.55H3.5V4.5Z" />
    </svg>
  );
}

export function Sidebar({ activeSpace, onSelectSpace }) {
  return (
    <aside className="w-60 bg-[#f8f9fa] border-r border-gray-200/90 flex flex-col shrink-0 overflow-y-auto select-none">
      {/* Home Header */}
      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-gray-900 tracking-tight">Home</h2>
        <button className="flex items-center gap-0.5 bg-white border border-gray-200/90 hover:border-gray-300 rounded-md px-1.5 py-1 text-gray-600 shadow-2xs transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 text-gray-400" />
        </button>
      </div>

      {/* Home Navigation Links */}
      <nav className="px-2.5 space-y-0.5 text-[13px]">
        <button className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-gray-900 font-medium hover:bg-gray-200/60 transition cursor-pointer">
          <span className="flex items-center gap-2.5">
            <SolidInboxIcon />
            <span>Inbox</span>
          </span>
          <span className="bg-[#e11d74] text-white text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
            4
          </span>
        </button>

        <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-200/60 hover:text-gray-900 transition cursor-pointer">
          <CornerUpLeft className="w-4 h-4 text-gray-400 shrink-0" />
          <span>Replies</span>
        </button>

        <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-200/60 hover:text-gray-900 transition cursor-pointer">
          <MessageSquareText className="w-4 h-4 text-gray-400 shrink-0" />
          <span>Assigned Comments</span>
        </button>

        <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-200/60 hover:text-gray-900 transition cursor-pointer">
          <UserCheck className="w-4 h-4 text-gray-400 shrink-0" />
          <span>My Tasks</span>
        </button>

        <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-200/60 hover:text-gray-900 transition cursor-pointer">
          <MoreHorizontal className="w-4 h-4 text-gray-400 shrink-0" />
          <span>More</span>
        </button>
      </nav>

      {/* Spaces */}
      <div className="mt-4 pt-3 border-t border-gray-200/60 px-2.5">
        <p className="px-2.5 mb-1.5 text-[11px] font-medium text-gray-400">Spaces</p>
        <div className="space-y-0.5 text-[13px]">
          {SPACES.map((space) => {
            const Icon = SPACE_ICONS[space.icon];
            const isActive = activeSpace === space.id;
            return (
              <button
                key={space.id}
                onClick={() => onSelectSpace(space.id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg transition cursor-pointer ${
                  isActive
                    ? 'bg-[#e8e9ec] text-gray-900 font-semibold'
                    : 'text-gray-600 hover:bg-gray-200/50 hover:text-gray-900'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-[5px] ${space.color} flex items-center justify-center text-white shrink-0`}
                >
                  <Icon className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <span className="truncate">{space.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Channels */}
      <div className="mt-5 px-2.5">
        <p className="px-2.5 mb-1.5 text-[11px] font-medium text-gray-400">Channels</p>
        <div className="space-y-0.5 text-[13px]">
          {CHANNELS.map((channel) => (
            <button
              key={channel.id}
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-200/50 hover:text-gray-900 transition cursor-pointer"
            >
              <span className="relative flex items-center justify-center shrink-0">
                <Hash className="w-3.5 h-3.5 text-gray-400" />
                {channel.badgeColor && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500 ring-1 ring-[#f8f9fa]" />
                )}
                {channel.dotColor && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-[2px] bg-purple-600 ring-1 ring-[#f8f9fa]" />
                )}
              </span>
              <span className="truncate">
                {channel.name}
                {channel.suffix && (
                  <span className="text-gray-400 font-normal"> – {channel.suffix}</span>
                )}
              </span>
            </button>
          ))}
          <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/50 transition cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            <span>Add chat</span>
          </button>
        </div>
      </div>

      {/* Direct Messages */}
      <div className="mt-5 px-2.5 pb-4">
        <p className="px-2.5 mb-1.5 text-[11px] font-medium text-gray-400">
          Direct Messages
        </p>
        <div className="space-y-0.5 text-[13px]">
          {DIRECT_MESSAGES.map((person) => (
            <button
              key={person.id}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-200/50 hover:text-gray-900 transition cursor-pointer"
            >
              <span className="flex items-center gap-2.5 truncate">
                <Avatar person={person} size="xs" showOnline />
                <span className={person.unread ? 'font-medium text-gray-900' : ''}>
                  {person.name}
                </span>
              </span>
              {person.unread && (
                <span className="bg-[#e11d74] text-white text-[11px] font-semibold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
                  {person.unread}
                </span>
              )}
            </button>
          ))}
          <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/50 transition cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            <span>Add people</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
