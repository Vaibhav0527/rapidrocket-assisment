import React from 'react';
import { PlusCircle, ChevronRight } from 'lucide-react';
import { StatusPill } from './StatusBadge';
import { TaskRow } from './TaskRow';

export function TaskList({ groups, onToggleGroup, onToggleSubtasks }) {
  return (
    <div className="flex-1 bg-white pb-3">
      {/* Table Column Headers */}
      <div className="grid task-columns items-center px-5 py-2 border-b border-gray-100 text-[12px] font-medium text-gray-400 select-none">
        <div className="pl-4">Name</div>
        <div>Assignee</div>
        <div>Labels</div>
        <div>Priority</div>
        <div className="flex justify-center">
          <button
            title="Add column"
            className="text-gray-400 hover:text-gray-600 transition cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Status Groups */}
      <div className="space-y-4 mt-2">
        {groups.map((group) => (
          <section key={group.id}>
            {/* Group Header */}
            <div className="px-5 py-1.5 flex items-center gap-2.5 select-none">
              <button
                aria-expanded={group.isOpen}
                onClick={() => onToggleGroup(group.id)}
                className="text-gray-400 hover:text-gray-700 w-3 flex justify-center cursor-pointer"
                title={group.isOpen ? 'Collapse group' : 'Expand group'}
              >
                <ChevronRight size={14} className={group.isOpen ? "rotate-90" : ""} />
              </button>

              <StatusPill status={group.status} label={group.label} />
              <span className="text-[12px] font-medium text-gray-400">
                {group.count}
              </span>
            </div>

            {/* Tasks */}
            {group.isOpen && (
              <div className="mt-0.5">
                {group.tasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    status={group.status}
                    onToggleSubtasks={onToggleSubtasks}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}


