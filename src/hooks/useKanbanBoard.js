import { useEffect, useState } from 'react';
import { COLUMN_IDS, initialBoardState } from '../kanbanData';

const STORAGE_KEY = 'kanban-board-state';

const safeLoadState = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialBoardState;
    const parsed = JSON.parse(stored);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed[COLUMN_IDS.TODO] ||
      !parsed[COLUMN_IDS.IN_PROGRESS] ||
      !parsed[COLUMN_IDS.DONE]
    ) {
      return initialBoardState;
    }
    return parsed;
  } catch (e) {
    console.warn('Failed to load kanban state from localStorage:', e);
    return initialBoardState;
  }
};

export function useKanbanBoard() {
  const [board, setBoard] = useState(() => safeLoadState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch (e) {
      console.warn('Failed to save kanban state to localStorage:', e);
    }
  }, [board]);

  const addTask = (columnId, title, description) => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    if (!trimmedTitle) return;

    setBoard((prev) => {
      const newTask = {
        id: `task-${Date.now()}`,
        title: trimmedTitle,
        description: trimmedDescription || 'No description provided.',
      };

      return {
        ...prev,
        [columnId]: [newTask, ...(prev[columnId] || [])],
      };
    });
  };

  const moveTask = (sourceColumnId, destColumnId, sourceIndex, destIndex) => {
    if (!sourceColumnId || !destColumnId) return;

    setBoard((prev) => {
      const sourceTasks = Array.from(prev[sourceColumnId] || []);
      const [moved] = sourceTasks.splice(sourceIndex, 1);
      if (!moved) return prev;

      if (sourceColumnId === destColumnId) {
        sourceTasks.splice(destIndex, 0, moved);
        return {
          ...prev,
          [sourceColumnId]: sourceTasks,
        };
      }

      const destTasks = Array.from(prev[destColumnId] || []);
      destTasks.splice(destIndex, 0, moved);

      return {
        ...prev,
        [sourceColumnId]: sourceTasks,
        [destColumnId]: destTasks,
      };
    });
  };

  const resetBoard = () => {
    setBoard(initialBoardState);
  };

  return {
    board,
    addTask,
    moveTask,
    resetBoard,
  };
}


