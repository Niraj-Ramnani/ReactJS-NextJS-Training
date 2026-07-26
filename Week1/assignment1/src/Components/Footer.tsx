import type { Todo } from "../todo";

interface FooterProps {
  todos: Todo[];
}

function Footer({ todos }: FooterProps) {
  const total = todos.length;

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  const pending = total - completed;

  return (
    <footer>
      <p>Total : {total}</p>
      <p>Completed : {completed}</p>
      <p>Pending : {pending}</p>
    </footer>
  );
}

export default Footer;