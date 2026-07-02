// src/components/TodoList/TodoList.jsx
import { TodoProvider } from './context';
import styles from './TodoList.module.css';

function TodoList({ children }) {
  return (
    <TodoProvider>
      <div className={styles.container}>
        {children}
      </div>
    </TodoProvider>
  );
}

export default TodoList;