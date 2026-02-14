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

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleClick = () => {
    if (title.trim() === "") return;
    const newTodo = {
      id: getMaxId(todos) + 1,
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setTitle("");
  };

  return (
    <>
      <div>
        {todos.map((todo) => (
          <div key={todo.id}>
            {todo.title} {todo.completed ? "完了" : "未完了"}
            <input type="checkbox" checked={todo.completed} readOnly />
          </div>
        ))}
        <input
          type="text"
          placeholder="新しいタスクを追加"
          onChange={handleOnChange}
        />
        <button onClick={handleClick}>追加</button>
      </div>
    </>
  );
}

export default App;
