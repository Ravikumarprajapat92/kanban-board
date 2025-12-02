import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';

export function Column({ columnId, title, tasks }) {
  return (
    <div className="kanban-column">
      <h3 className="kanban-column__title">{title}</h3>
      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            className={`kanban-column__body${
              snapshot.isDraggingOver ? ' kanban-column__body--drag-over' : ''
            }`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}


