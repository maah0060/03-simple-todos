import "./App.css";
import { useState } from "react";
import "./assets/App.scss";
import TodoCounter from "./components/TodoCounter";

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Learn React", done: false },
    { id: 2, title: "Build something cool", done: true },
  ]);
  console.log(todos);
  const [todoTitle, setTodoTitle] = useState("");

  const handleDoneTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTodo: Todo = {
      id: Math.max(0, ...todos.map((todo) => todo.id)) + 1,
      title: todoTitle,
      done: false,
    };

    setTodos([...todos, newTodo]);

    setTodoTitle("");
  };

  return (
    <>
      <h1>Todos</h1>
      <TodoCounter count={todos.length} />
      {todos.length > 0 ? (
        <>
          <ul>
            {todos.map((todo) => (
              <li
                key={todo.id}
                onClick={() => handleDoneTodo(todo.id)}
                style={{ cursor: "pointer" }}
              >
                {todo.title}
                {todo.done ? " Done " : ""}
                {/* <button onClick={() => handleDoneTodo(todo.id)}>Done</button> */}
                <button className="btn btn-danger btn-sm m-2">Delete</button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p>You have no todos</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          aria-label="todo-title"
          type="text"
          onChange={(e) => setTodoTitle(e.target.value)}
          value={todoTitle}
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Submit
        </button>
      </form>
    </>
  );
}

export default App;
