import React, { useState } from 'react';
import { COLUMNS, COLUMN_IDS } from '../kanbanData';

export function NewTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [columnId, setColumnId] = useState(COLUMN_IDS.TODO);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }
    onAdd(columnId, title, description);
    setTitle('');
    setDescription('');
    setColumnId(COLUMN_IDS.TODO);
  };

  return (
    <form className="new-task-form" onSubmit={handleSubmit}>
      <div className="new-task-form__row">
        <div className="new-task-form__field">
          <label htmlFor="new-task-title">Title</label>
          <input
            id="new-task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
          />
        </div>
        <div className="new-task-form__field">
          <label htmlFor="new-task-column">Column</label>
          <select
            id="new-task-column"
            value={columnId}
            onChange={(e) => setColumnId(e.target.value)}
          >
            {COLUMNS.map((col) => (
              <option key={col.id} value={col.id}>
                {col.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="new-task-form__field">
        <label htmlFor="new-task-description">Description</label>
        <textarea
          id="new-task-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter a short description (optional)"
        />
      </div>
      <div className="new-task-form__actions">
        <button type="submit">Add Task</button>
      </div>
    </form>
  );
}


