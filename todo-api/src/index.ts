import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const getMaxId = (todos: Todo[]) => {
  return todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) : 0;
};

const todos: Todo[] = [
  { id: 1, title: "タスク1", completed: false },
  { id: 2, title: "タスク2", completed: true },
  { id: 3, title: "タスク3", completed: false },
];

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/todos", (c) => {
  return c.json(todos);
});

app.post("/todos", async (c) => {
  // bodyからtitleを取得して新しいTodoを作成し、todos配列に追加する
  const { title } = await c.req.json();
  const newTodo: Todo = {
    id: getMaxId(todos) + 1,
    title,
    completed: false,
  };
  todos.push(newTodo);
  return c.json(newTodo);
});

app.patch("/todos/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const { completed } = await c.req.json();

  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return c.notFound();
  }

  if (typeof completed !== "boolean") {
    return c.json({ message: "completed must be boolean" }, 400);
  }

  todo.completed = completed;
  return c.json(todo);
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
