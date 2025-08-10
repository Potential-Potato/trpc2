import { z } from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(1, "required title!"),
  content: z.string().optional(),
});
export type CreateTodoInput = z.infer<typeof createTodoSchema>;

export const updateTodoSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  content: z.string().optional(),
});
export type updateTodoInput = z.infer<typeof updateTodoSchema>;

export const deleteTodoSchema = z.object({
  id: z.number(),
});
