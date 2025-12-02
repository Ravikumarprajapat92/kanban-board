import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { COLUMNS } from '../kanbanData';
import { useKanbanBoard } from '../hooks/useKanbanBoard';
import { Column } from './Column';
import { NewTaskForm } from './NewTaskForm';

export function KanbanBoard() {
  const { board, addTask, moveTask, resetBoard } = useKanbanBoard();

  const handleDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    moveTask(
      source.droppableId,
      destination.droppableId,
      source.index,
      destination.index
    );
  };

  return (
    <div className="kanban">
      <header className="kanban__header">
        <div>
          <h1 className="kanban__title">Kanban Board</h1>
          <p className="kanban__subtitle">
            Manage tasks across Todo, In Progress, and Done columns with drag-and-drop.
          </p>
        </div>
        <button type="button" className="kanban__reset" onClick={resetBoard}>
          Reset Board
        </button>
      </header>

      <NewTaskForm onAdd={addTask} />

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="kanban__columns">
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              columnId={column.id}
              title={column.title}
              tasks={board[column.id] || []}
            />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}


