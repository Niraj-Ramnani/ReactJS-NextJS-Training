import { useState } from "react";

interface TodoFormProps {
  addTodo: (task: string) => void;
}

function TodoForm({ addTodo }: TodoFormProps) {
  const [task, setTask] = useState("");

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    addTodo(task);

    setTask("");
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setTask(event.target.value);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={task}
        onChange={handleInputChange}
      />

      <button type="submit">
        Add
      </button>
    </form>
  );
}

export default TodoForm;