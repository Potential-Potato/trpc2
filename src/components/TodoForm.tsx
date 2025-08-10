import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { trpc } from "../utils/trpc.client";
import { createTodoSchema, CreateTodoInput } from "@/server/schemas/todo";

export default function TodoForm() {
  const utils = trpc.useContext();
  const createTodo = trpc.todo.addTodo.useMutation({
    onSuccess: () => {
      utils.todo.getAllTodo.invalidate();
      form.reset();
    },
  });

  const form = useForm<CreateTodoInput>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  const onSubmit = (values: CreateTodoInput) => {
    createTodo.mutate(values);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input {...form.register("title")} placeholder="Title" />
      {form.formState.errors.title && (
        <p style={{ color: "red" }}>{form.formState.errors.title.message}</p>
      )}
      <input {...form.register("content")} placeholder="Content" />
      {form.formState.errors.content && (
        <p style={{ color: "red" }}>{form.formState.errors.content.message}</p>
      )}
      <button type="submit">Add</button>
    </form>
  );
}
