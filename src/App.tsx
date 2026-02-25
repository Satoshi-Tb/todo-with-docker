import { useEffect, useState } from "react";
import type { Todo } from "./types";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    // サーバーからTODOリストを取得する
    const fetchData = async () => {
      const data = (await fetch("http://localhost:3000/todos").then((res) =>
        res.json(),
      )) as Todo[];

      setTodos(data);
    };
    fetchData();
  }, []);

  // 新しいTODOをサーバーに追加する関数
  const createTodo = async (title: string) => {
    const newTodo = (await fetch("http://localhost:3000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    }).then((res) => res.json())) as Todo;

    return newTodo;
  };

  // TODOの完了状態をサーバーに更新する関数
  const updateTodo = async (id: number, completed: boolean) => {
    const updatedTodo = (await fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed }),
    }).then((res) => res.json())) as Todo;

    return updatedTodo;
  };

  const handleNewTodoTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleAddTodoClick = async () => {
    if (title.trim() === "") return;
    const newTodo = await createTodo(title);
    if (!newTodo) return;
    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const handleTodoComplete = async (id: number) => {
    const target = todos.find((t) => t.id === id);
    if (!target) return;

    const newTodo = await updateTodo(id, !target.completed);
    console.log(newTodo);
    if (!newTodo) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: newTodo.completed } : todo,
      ),
    );
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">
          TODOアプリ
        </h1>

        <div className="mb-6 flex gap-2">
          <input
            type="text"
            value={title}
            placeholder="新しいタスクを追加"
            onChange={handleNewTodoTitleChange}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <button
            onClick={handleAddTodoClick}
            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
          >
            追加
          </button>
        </div>

        {todos.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
            <p className="font-medium text-slate-700">タスクがありません</p>
            <p className="text-sm text-slate-500">
              新しいタスクを追加してください
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <span
                  className={`mr-2 text-slate-800 ${todo.completed ? "line-through text-slate-400" : ""}`}
                >
                  {todo.title}
                </span>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleTodoComplete(todo.id)}
                  className="h-5 w-5 cursor-pointer accent-blue-600"
                />
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="mt-6 text-right text-sm text-slate-600">
            完了済み: {todos.filter((todo) => todo.completed).length} /{" "}
            {todos.length}
          </p>
        )}
      </div>
    </main>
  );
}

export default App;
