import { useState } from "react";
import "./App.css";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const getMaxId = (todos: Todo[]) => {
  return todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) : 0;
};

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, title: "タスク1", completed: false },
    { id: 2, title: "タスク2", completed: true },
    { id: 3, title: "タスク3", completed: false },
  ]);

  const handleNewTodoTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleAddTodoClick = () => {
    if (title.trim() === "") return;
    const newTodo = {
      id: getMaxId(todos) + 1,
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const handleTodoComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <>
      <div>
        {todos.map((todo) => (
          <div key={todo.id}>
            <span className={`todo-title${todo.completed ? " completed" : ""}`}>
              {todo.title}
            </span>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleTodoComplete(todo.id)}
            />
          </div>
        ))}
        <input
          type="text"
          placeholder="新しいタスクを追加"
          onChange={handleNewTodoTitleChange}
        />
        <button onClick={handleAddTodoClick}>追加</button>
      </div>
    </>
  );
}

export default App;
