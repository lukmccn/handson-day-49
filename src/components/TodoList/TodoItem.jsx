// src/components/TodoList/TodoItem.jsx
import { useState } from 'react';
import styles from './TodoList.module.css';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      onUpdate(todo.id, trimmed);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Yakin hapus todo ini?')) {
      onDelete(todo.id);
    }
  };

  return (
    <li className={styles.item}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className={styles.editInput}
          autoFocus
        />
      ) : (
        <span
          className={todo.completed ? styles.completed : ''}
          onClick={() => onToggle(todo.id)}
        >
          {todo.text}
        </span>
      )}
      {isEditing ? (
        <button onClick={handleSave} className={styles.saveButton}>
          Simpan
        </button>
      ) : (
        <button onClick={() => setIsEditing(true)} className={styles.editButton}>
          Edit
        </button>
      )}
      <button onClick={handleDelete} className={styles.deleteButton}>
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;