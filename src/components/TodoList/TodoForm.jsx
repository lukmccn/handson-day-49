// src/components/TodoList/TodoForm.jsx
import { useState } from 'react';
import { useTodo } from './context';
import styles from './TodoList.module.css';

function TodoForm() {
  const [text, setText] = useState('');
  const { addTodo } = useTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed) {
      addTodo(trimmed);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tambah todo baru..."
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        Tambah
      </button>
    </form>
  );
}

export default TodoForm;