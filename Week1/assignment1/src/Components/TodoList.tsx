import TodoItem from "./TodoItem";
import type { Todo } from "../todo";

interface TodoListProps {
  todos: Todo[];
  deleteTodo: (id: number) => void;
  toggleComplete: (id: number) => void;
}

function TodoList({
  todos,
  deleteTodo,
  toggleComplete,
}: TodoListProps) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">No Tasks Available</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;