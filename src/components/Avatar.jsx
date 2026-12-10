import React from 'react';

export function Avatar({ person, size = 'sm', showOnline = false, className = '' }) {
  const sizeClasses = {
    xs: 'w-5 h-5 text-[10px]',
    sm: 'w-6 h-6 text-[11px]',
    md: 'w-7 h-7 text-xs',
  };

  return (
    <div className={`relative inline-flex shrink-0 ${className}`} title={person.name}>
      <div
        className={`${sizeClasses[size]} ${person.bg} rounded-full flex items-center justify-center font-medium text-white ring-2 ring-white select-none`}
      >
        {person.initials}
      </div>
      {showOnline && person.online && (
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
      )}
    </div>
  );
}

export function AvatarGroup({ people = [] }) {
  if (!people.length) return <span className="text-gray-400 text-sm">-</span>;

  return (
    <div className="flex items-center -space-x-1.5">
      {people.map((person) => (
        <Avatar key={person.id} person={person} size="sm" />
      ))}
    </div>
  );
}
