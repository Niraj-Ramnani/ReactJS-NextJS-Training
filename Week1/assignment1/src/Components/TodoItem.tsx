import type { Todo } from "../todo";

interface TodoItemProps {
  todo: Todo;
  deleteTodo: (id: number) => void;
  toggleComplete: (id: number) => void;
}

function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
}: TodoItemProps) {
  return (
    <div className="todo-item">
      <div className="task">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <span className={todo.completed ? "completed" : ""}>
          {todo.text}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;