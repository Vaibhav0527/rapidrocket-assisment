import React, { useLayoutEffect, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { IconRail } from './components/IconRail';
import { Sidebar } from './components/Sidebar';
import { MainHeader } from './components/MainHeader';
import { TaskList } from './components/TaskList';
import { INITIAL_TASK_GROUPS, SPACES, PEOPLE } from './data/mockData';

export default function App() {
  const [railItem, setRailItem] = useState('chat');
  const [activeSpace, setActiveSpace] = useState('marketing');
  const [activeTab, setActiveTab] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [taskGroups, setTaskGroups] = useState(INITIAL_TASK_GROUPS);

  const currentSpace =
    SPACES.find((space) => space.id === activeSpace) || SPACES[1];

  const handleToggleGroup = (groupId) => {
    setTaskGroups((prev) =>
      prev.map((group) =>
        group.id === groupId ? { ...group, isOpen: !group.isOpen } : group
      )
    );
  };

  const handleToggleSubtasks = (taskId) => {
    setTaskGroups((prev) =>
      prev.map((group) => ({
        ...group,
        tasks: group.tasks.map((task) =>
          task.id === taskId
            ? { ...task, subtasksOpen: !task.subtasksOpen }
            : task
        ),
      }))
    );
  };

  const handleAddTask = () => {
    const newTask = {
      id: `t-${Date.now()}`,
      name: 'New Marketing Task',
      assignees: [PEOPLE.joey],
      label: { text: 'Planning', style: 'bg-sky-100 text-sky-700' },
      priority: 'Normal',
    };

    setTaskGroups((prev) =>
      prev.map((group) =>
        group.id === 'open'
          ? {
              ...group,
              isOpen: true,
              count: group.count + 1,
              tasks: [newTask, ...group.tasks],
            }
          : group
      )
    );
  };

  // Filter tasks when user types in the top search bar
  const filteredGroups = taskGroups.map((group) => {
    if (!searchQuery.trim()) return group;
    const query = searchQuery.toLowerCase();
    return {
      ...group,
      tasks: group.tasks.filter((task) =>
        task.name.toLowerCase().includes(query)
      ),
    };
  });

  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    function fitWorkspace() {
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.clientHeight;
      canvas.style.width = Math.max(1100, width) + 'px';
      canvas.style.height = 'auto';
      const scale = Math.min(1, width / canvas.offsetWidth, height / canvas.offsetHeight);
      canvas.style.width = width / scale + 'px';
      canvas.style.height = height / scale + 'px';
      canvas.style.transform = `scale(${scale})`;
    }

    fitWorkspace();
    window.addEventListener('resize', fitWorkspace);
    return () => window.removeEventListener('resize', fitWorkspace);
  }, [activeTab, taskGroups, searchQuery, activeSpace]);

  return (
    <div ref={canvasRef} className="workspace flex flex-col bg-[#f7f8fa] overflow-hidden">
      <TopBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="flex-1 flex">
        <IconRail activeItem={railItem} onSelect={setRailItem} />

        <Sidebar activeSpace={activeSpace} onSelectSpace={setActiveSpace} />

        <main className="flex-1 flex flex-col min-w-0 bg-white rounded-tl-xl border-t border-l border-gray-200/80 overflow-hidden shadow-2xs">
          <MainHeader
            spaceName={currentSpace.name}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onAddTask={handleAddTask}
          />

          {activeTab === 'list' ? (
            <TaskList
              groups={filteredGroups}
              onToggleGroup={handleToggleGroup}
              onToggleSubtasks={handleToggleSubtasks}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} view for{' '}
              {currentSpace.name}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

