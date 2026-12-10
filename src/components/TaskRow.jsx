import React from 'react';
import { GitBranch, ChevronRight } from 'lucide-react';
import { AvatarGroup } from './Avatar';
import { StatusIcon, PriorityFlag } from './StatusBadge';

export function TaskRow({ task, status, onToggleSubtasks }) {
  const hasSubtasks = task.subtasks && task.subtasks.length > 0;

  return (
    <>
      {/* Main Task Row */}
      <div className="grid task-columns items-center px-5 py-2.5 border-b border-gray-100 hover:bg-gray-50/80 transition text-[13px] group">
        {/* Name */}
        <div className="flex items-center gap-2.5 pl-4 min-w-0">
          {hasSubtasks ? (
            <button
              onClick={() => onToggleSubtasks(task.id)}
              className="text-gray-400 hover:text-gray-700 -ml-4 w-3 flex justify-center cursor-pointer"
              title="Toggle subtasks" aria-expanded={task.subtasksOpen}
            >
              <ChevronRight size={14} className={task.subtasksOpen ? "rotate-90" : ""} />
            </button>
          ) : null}

          <StatusIcon status={status} />
          <span className="text-gray-800 font-normal truncate">{task.name}</span>

          {hasSubtasks && (
            <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 ml-0.5">
              <GitBranch className="w-3 h-3" />
              {task.subtasks.length}
            </span>
          )}
        </div>

        {/* Assignee */}
        <div className="flex items-center">
          <AvatarGroup people={task.assignees} />
        </div>

        {/* Labels */}
        <div className="flex items-center">
          {task.label ? (
            <span
              className={`px-2 py-0.5 rounded-md text-[12px] font-medium ${task.label.style}`}
            >
              {task.label.text}
            </span>
          ) : (
            <span className="text-gray-400">-</span>
          )}
        </div>

        {/* Priority */}
        <div className="flex items-center">
          <PriorityFlag priority={task.priority} />
        </div>

        <div />
      </div>

      {/* Subtasks */}
      {hasSubtasks &&
        task.subtasksOpen &&
        task.subtasks.map((subtask) => (
          <div
            key={subtask.id}
            className="grid task-columns items-center px-5 py-2.5 border-b border-gray-100 hover:bg-gray-50/80 transition text-[13px]"
          >
            <div className="flex items-center gap-2.5 pl-10 min-w-0">
              <StatusIcon status="open" />
              <span className="text-gray-700 truncate">{subtask.name}</span>
            </div>
            <div />
            <div />
            <div />
            <div />
          </div>
        ))}
    </>
  );
}

