// src/components/TodoList/context.js
import { createContext, useContext, useState } from 'react';

const TodoContext = createContext(null);

const initialTodos = [
  { id: 1, text: 'Belajar React', completed: false },
  { id: 2, text: 'Membuat TodoList', completed: true },
  { id: 3, text: 'Memahami Compound Component', completed: false },
];

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(initialTodos);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const updateTodo = (id, newText) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, deleteTodo, toggleTodo, updateTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo harus digunakan di dalam TodoProvider');
  }
  return context;
}