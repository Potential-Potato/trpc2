"use client";
import { trpc } from "@/server/client";
import { useState } from "react";

export default function TodoPage() {
  const utils = trpc.useContext();
  const todosQuery = trpc.todo.getAllTodo.useQuery();
  const addTodoMutation = trpc.todo.addTodo.useMutation({
    onSuccess() {
      utils.todo.getAllTodo.invalidate();
    },
  });

  const [title, setTitle] = useState("");

  if (todosQuery.isLoading) return <p>Loading...</p>;

  return (
    <>
      <ul>
        {todosQuery.data?.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          addTodoMutation.mutate({ title });
          setTitle("");
        }}
      >
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add Todo</button>
      </form>
    </>
  );
}
