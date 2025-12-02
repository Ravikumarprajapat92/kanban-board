export const COLUMN_IDS = {
  TODO: 'todo',
  IN_PROGRESS: 'inProgress',
  DONE: 'done',
};

export const COLUMNS = [
  { id: COLUMN_IDS.TODO, title: 'Todo' },
  { id: COLUMN_IDS.IN_PROGRESS, title: 'In Progress' },
  { id: COLUMN_IDS.DONE, title: 'Done' },
];

export const initialBoardState = {
  [COLUMN_IDS.TODO]: [
    {
      id: 'task-1',
      title: 'Set up project',
      description: 'Clean CRA boilerplate and configure Kanban board.',
    },
    {
      id: 'task-2',
      title: 'Design columns',
      description: 'Define Todo, In Progress, and Done columns.',
    },
  ],
  [COLUMN_IDS.IN_PROGRESS]: [
    {
      id: 'task-3',
      title: 'Implement drag-and-drop',
      description: 'Wire up @hello-pangea/dnd with the board state.',
    },
  ],
  [COLUMN_IDS.DONE]: [
    {
      id: 'task-4',
      title: 'Install dependencies',
      description: 'Add @hello-pangea/dnd and sass to the project.',
    },
  ],
};


