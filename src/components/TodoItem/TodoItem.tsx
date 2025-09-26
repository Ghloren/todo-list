import React, { useState } from 'react';
import { Todo } from '../../types/todo';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ 
  todo, 
  onToggle, 
  onDelete, 
  onEdit 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      onEdit(todo.id, editText);
    }
    setIsEditing(!isEditing);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleBlur = () => {
    if (isEditing) {
      handleEdit();
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-item__checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="todo-item__edit-input"
          autoFocus
        />
      ) : (
        <span 
          className="todo-item__text"
          onDoubleClick={handleDoubleClick}
        >
          {todo.text}
        </span>
      )}
      
      <div className="todo-item__actions">
        <button 
          onClick={handleEdit}
          className="todo-item__button todo-item__button--edit"
        >
          {isEditing ? '✓' : '✎'}
        </button>
        <button 
          onClick={() => onDelete(todo.id)}
          className="todo-item__button todo-item__button--delete"
        >
          ×
        </button>
      </div>
    </div>
  );
};


