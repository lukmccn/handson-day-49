// src/App.jsx
import TodoList from './components/TodoList/TodoList';
import TodoForm from './components/TodoList/TodoForm';
import TodoItem from './components/TodoList/TodoItem';
import { useTodo } from './components/TodoList/context';

function TodoListView() {
  const { todos, toggleTodo, deleteTodo, updateTodo } = useTodo();

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      ))}
    </ul>
  );
}

function App() {
  return (
    <TodoList>
      <TodoForm />
      <TodoListView />
    </TodoList>
  );
}

export default App;