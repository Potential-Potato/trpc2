import React from "react";
import { trpc } from "../utils/trpc.client";

export default function TodoList() {
  const {
    data: todos,
    isLoading,
    isError,
    error,
  } = trpc.todo.getAllTodo.useQuery();

  if (isLoading) return <div>Loading todos...</div>;
  if (isError) return <div>Error: {error.message}</div>;
  if (!todos || todos.length === 0) return <div>No todos yet</div>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <h3>{todo.title}</h3>
          <p>{todo.content}</p>
        </li>
      ))}
    </ul>
  );
}
