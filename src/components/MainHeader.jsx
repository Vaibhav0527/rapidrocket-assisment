import React from 'react';
import {
  ChevronDown,
  Star,
  PhoneCall,
  MessageCircleHeart,
  Zap,
  Sparkles,
  Users,
  Hash,
  LayoutList,
  Kanban,
  GanttChart,
  Plus,
  Layers,
  GitBranch,
  Columns3,
  ListFilter,
  CheckCircle2,
  Search,
  Settings,
  Palette,
} from 'lucide-react';
import { VIEW_TABS, PEOPLE } from '../data/mockData';
import { Avatar } from './Avatar';

const TAB_ICONS = {
  hash: Hash,
  list: LayoutList,
  board: Kanban,
  gantt: GanttChart,
};

export function MainHeader({ spaceName, activeTab, onSelectTab, onAddTask }) {
  return (
    <div className="bg-white shrink-0 select-none">
      {/* Space Title Row */}
      <div className="px-5 pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-rose-500 flex items-center justify-center text-white">
            <Palette className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <button className="flex items-center gap-1 text-[15px] font-semibold text-gray-900 hover:text-gray-700 cursor-pointer">
            <span>{spaceName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>
          <button
            title="Favorite"
            className="text-gray-400 hover:text-amber-400 transition cursor-pointer"
          >
            <Star className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 text-[13px] text-gray-600">
          <button className="flex items-center gap-1 p-1 hover:bg-gray-100 rounded-md cursor-pointer">
            <PhoneCall className="w-4 h-4 text-gray-500" />
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded-md text-purple-600 cursor-pointer">
            <MessageCircleHeart className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded-md text-amber-500 cursor-pointer">
            <Zap className="w-4 h-4 fill-amber-400" />
          </button>
          <button className="flex items-center gap-1.5 px-2 py-1 hover:bg-gray-100 rounded-md text-gray-700 font-medium cursor-pointer">
            <Sparkles className="w-3.5 h-3.5 text-gray-600" />
            <span>Ask</span>
          </button>
          <button className="flex items-center gap-1.5 px-2 py-1 hover:bg-gray-100 rounded-md text-gray-700 font-medium cursor-pointer">
            <Users className="w-3.5 h-3.5 text-gray-600" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* View Tabs Row */}
      <div className="px-5 border-b border-gray-200 flex items-center gap-5 text-[13px]">
        {VIEW_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.icon];
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center gap-1.5 py-2 border-b-2 transition cursor-pointer ${
                isActive
                  ? 'border-gray-900 text-gray-900 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${tab.color}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}

        <button className="flex items-center gap-1 py-2 text-gray-400 hover:text-gray-700 transition cursor-pointer">
          <Plus className="w-3.5 h-3.5" />
          <span>View</span>
        </button>
      </div>

      {/* List Toolbar Row */}
      <div className="px-5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-500">
          <button
            title="Group by Status"
            className="p-1.5 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <Layers className="w-4 h-4" />
          </button>
          <button
            title="Subtasks"
            className="p-1.5 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <GitBranch className="w-4 h-4" />
          </button>
          <button
            title="Columns"
            className="p-1.5 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <Columns3 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            title="Filter"
            className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <ListFilter className="w-4 h-4" />
          </button>
          <button className="p-0.5 rounded-full hover:ring-2 hover:ring-gray-200 transition cursor-pointer">
            <Avatar person={PEOPLE.zeb} size="xs" />
          </button>
          <button
            title="Assignees"
            className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <Users className="w-4 h-4" />
          </button>
          <button
            title="Show closed"
            className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
          <button
            title="Search tasks"
            className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            title="View settings"
            className="p-1.5 border border-gray-200 text-gray-500 hover:bg-gray-100 rounded-md transition cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>

          {/* + Task split button */}
          <div className="flex items-center bg-gray-900 hover:bg-gray-800 text-white rounded-lg overflow-hidden shadow-2xs transition">
            <button
              onClick={onAddTask}
              className="flex items-center gap-1 px-2.5 py-1.5 text-[12px] font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Task</span>
            </button>
            <button className="px-1.5 py-1.5 border-l border-gray-700 hover:bg-gray-700 cursor-pointer">
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
