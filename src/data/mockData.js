// Clean, human-readable mock data matching the UI layout

export const PEOPLE = {
  joey: {
    id: 'joey',
    name: 'Joey Cox',
    initials: 'JC',
    bg: 'bg-emerald-600',
    online: true,
    unread: 2,
  },
  zeb: {
    id: 'zeb',
    name: 'Zeb Evans',
    initials: 'ZE',
    bg: 'bg-sky-600',
    online: true,
  },
  brendan: {
    id: 'brendan',
    name: 'Brendan',
    initials: 'BR',
    bg: 'bg-amber-700',
    online: true,
  },
  olga: {
    id: 'olga',
    name: 'Olga O.',
    initials: 'OO',
    bg: 'bg-rose-400',
    online: true,
  },
  ricardo: {
    id: 'ricardo',
    name: 'Ricardo',
    initials: 'RI',
    bg: 'bg-amber-500',
    online: true,
  },
  alex: {
    id: 'alex',
    name: 'Alex M.',
    initials: 'AM',
    bg: 'bg-violet-600',
    online: true,
  },
  maya: {
    id: 'maya',
    name: 'Maya K.',
    initials: 'MK',
    bg: 'bg-lime-600',
    online: false,
  },
};

export const SPACES = [
  { id: 'product', name: 'Product', color: 'bg-purple-600', icon: 'pen' },
  { id: 'marketing', name: 'Marketing', color: 'bg-rose-500', icon: 'megaphone' },
  { id: 'qa', name: 'Quality Engineering', color: 'bg-blue-600', icon: 'globe' },
  { id: 'design', name: 'Design', color: 'bg-emerald-600', icon: 'palette' },
];

export const CHANNELS = [
  { id: 'general', name: 'General', suffix: 'Mango Tech', badgeColor: 'text-orange-500' },
  { id: 'welcome', name: 'Welcome' },
  { id: 'product-ch', name: 'Product', dotColor: 'bg-purple-600' },
];

export const VIEW_TABS = [
  { id: 'chat', label: 'Chat', icon: 'hash', color: 'text-purple-600' },
  { id: 'list', label: 'List', icon: 'list', color: 'text-purple-600' },
  { id: 'board', label: 'Board', icon: 'board', color: 'text-blue-600' },
  { id: 'gantt', label: 'Gantt', icon: 'gantt', color: 'text-rose-500' },
];

export const INITIAL_TASK_GROUPS = [
  {
    id: 'done',
    status: 'done',
    label: 'DONE',
    count: 5,
    isOpen: true,
    tasks: [
      {
        id: 't1',
        name: 'SEO Research',
        assignees: [PEOPLE.zeb, PEOPLE.olga],
        label: { text: 'Initiation', style: 'bg-emerald-100 text-emerald-800' },
        priority: null,
      },
      {
        id: 't2',
        name: 'CMS Vendors',
        assignees: [PEOPLE.olga],
        label: null,
        priority: 'High',
      },
      {
        id: 't3',
        name: 'Promotion Landing Page',
        assignees: [PEOPLE.alex],
        label: { text: 'Planning', style: 'bg-sky-100 text-sky-700' },
        priority: 'Urgent',
      },
    ],
  },
  {
    id: 'in-progress',
    status: 'in-progress',
    label: 'IN PROGRESS',
    count: 3,
    isOpen: true,
    tasks: [
      {
        id: 't4',
        name: 'Campaign Kickoff',
        assignees: [PEOPLE.ricardo],
        label: { text: 'Execution', style: 'bg-orange-100 text-amber-800' },
        priority: 'Normal',
        subtasksOpen: true,
        subtasks: [
          { id: 'st1', name: 'Landing page' },
          { id: 'st2', name: 'About page' },
        ],
      },
    ],
  },
  {
    id: 'open',
    status: 'open',
    label: 'OPEN',
    count: 3,
    isOpen: true,
    tasks: [
      {
        id: 't5',
        name: 'Copy Review',
        assignees: [PEOPLE.ricardo],
        label: { text: 'Initiation', style: 'bg-emerald-100 text-emerald-800' },
        priority: 'Low',
      },
      {
        id: 't6',
        name: 'Budget Assessment',
        assignees: [PEOPLE.maya, PEOPLE.olga],
        label: null,
        priority: null,
      },
      {
        id: 't7',
        name: 'Customer Reference',
        assignees: [PEOPLE.brendan, PEOPLE.maya],
        label: { text: 'Planning', style: 'bg-sky-100 text-sky-700' },
        priority: 'Urgent',
      },
    ],
  },
  {
    id: 'in-review',
    status: 'in-review',
    label: 'IN REVIEW',
    count: 3,
    isOpen: false,
    tasks: [
      {
        id: 't8',
        name: 'Social Media Assets',
        assignees: [PEOPLE.joey],
        label: { text: 'Execution', style: 'bg-orange-100 text-amber-800' },
        priority: 'Normal',
      },
      {
        id: 't9',
        name: 'Email Drip Sequence',
        assignees: [PEOPLE.olga],
        label: { text: 'Planning', style: 'bg-sky-100 text-sky-700' },
        priority: 'High',
      },
    ],
  },
];
