import React from 'react';
import {
  ChevronDown,
  Calendar,
  Search,
  CheckCircle2,
  SquarePen,
} from 'lucide-react';
import { Avatar } from './Avatar';
import { PEOPLE } from '../data/mockData';

export function TopBar({ searchQuery, onSearchChange }) {
  return (
    <header className="h-11 bg-[#f7f8fa] border-b border-gray-200/80 px-3 flex items-center justify-between shrink-0 select-none">
      {/* Left: Workspace switcher + upcoming meeting */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 bg-white border border-gray-200/90 hover:border-gray-300 rounded-lg px-2.5 py-1 text-[13px] font-medium text-gray-800 shadow-2xs transition cursor-pointer">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
          </svg>
          <span>Mango Tech</span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
        </button>

        <div className="hidden sm:flex items-center gap-1.5 text-[13px] text-gray-600 pl-2 border-l border-gray-200">
          <Calendar className="w-4 h-4 text-amber-500" />
          <span className="font-medium text-gray-800">All Hands</span>
          <span className="text-gray-400">in 13m</span>
        </div>
      </div>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ⌘K"
            className="w-full bg-gray-200/60 hover:bg-gray-200/80 focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 border border-transparent rounded-lg pl-8 pr-8 py-1 text-[13px] text-gray-800 placeholder-gray-500 outline-none transition"
          />
          <button
            title="AI Search"
            className="absolute right-2.5 cursor-pointer"
          >
            {/* Colorful 6-petal AI icon */}
            <svg viewBox="0 0 24 24" className="w-4 h-4">
              <circle cx="12" cy="5.5" r="2.3" fill="#f97316" />
              <circle cx="17.6" cy="8.8" r="2.3" fill="#ec4899" />
              <circle cx="17.6" cy="15.2" r="2.3" fill="#a855f7" />
              <circle cx="12" cy="18.5" r="2.3" fill="#3b82f6" />
              <circle cx="6.4" cy="15.2" r="2.3" fill="#06b6d4" />
              <circle cx="6.4" cy="8.8" r="2.3" fill="#eab308" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right: Quick actions + profile */}
      <div className="flex items-center gap-2.5">
        <button
          title="My Tasks"
          className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-200/60 rounded-md transition cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
        </button>
        <button
          title="New Note"
          className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-200/60 rounded-md transition cursor-pointer"
        >
          <SquarePen className="w-4 h-4" />
        </button>
        <Avatar person={PEOPLE.joey} size="md" showOnline />
      </div>
    </header>
  );
}
