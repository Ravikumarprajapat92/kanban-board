import React from 'react';
import { Draggable } from '@hello-pangea/dnd';

export function TaskCard({ task, index }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-card${snapshot.isDragging ? ' task-card--dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <h4 className="task-card__title">{task.title}</h4>
          <p className="task-card__description">{task.description}</p>
        </div>
      )}
    </Draggable>
  );
}


