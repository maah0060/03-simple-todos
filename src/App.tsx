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

  const done = todos.filter((todo) => todo.done).length;

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (todoTitle.length < 3) {
      return;
    }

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
      <TodoCounter count={todos.length} done={done} />
      {todos.length > 0 ? (
        <>
          <ul>
            {todos.map((todo) => (
              <li key={todo.id} style={{ cursor: "pointer" }}>
                <span onClick={() => handleDoneTodo(todo.id)}>
                  {todo.title}
                  {todo.done ? " Done " : ""}
                </span>

                <button
                  className="btn btn-danger btn-sm m-2"
                  onClick={() => handleDeleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
          <h2>Done todos</h2>
          <ul>
            {todos.map((todo) => (
              <li key={todo.id} style={{ cursor: "pointer" }}>
                {todo.done && (
                  <>
                    {" "}
                    <span onClick={() => handleDoneTodo(todo.id)}>
                      {todo.title}{" "}
                    </span>
                    <button
                      className="btn btn-danger btn-sm m-2"
                      onClick={() => handleDeleteTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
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
        {todoTitle.length < 3 ? (
          <>
            <button type="submit" className="btn btn-primary btn-sm" disabled>
              Submit
            </button>
            <p>Todo title has to be more than 3 characters</p>
          </>
        ) : (
          <button type="submit" className="btn btn-primary btn-sm">
            Submit
          </button>
        )}
      </form>
    </>
  );
}

export default App;
