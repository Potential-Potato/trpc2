import { procedure, router } from "../trpc.server";
import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../services/todo";
import {
  createTodoSchema,
  updateTodoSchema,
  deleteTodoSchema,
} from "../schemas/todo";

export const todoRouter = router({
  getAllTodo: procedure.query(getAllTodos),
  addTodo: procedure
    .input(createTodoSchema)
    .mutation(({ input }) => createTodo(input)),
  updateTodo: procedure
    .input(updateTodoSchema)
    .mutation(({ input }) => updateTodo(input.id, input)),
  deleteTodo: procedure
    .input(deleteTodoSchema)
    .mutation(({ input }) => deleteTodo(input.id)),
});
