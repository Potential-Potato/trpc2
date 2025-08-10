import { prisma } from "../prisma";
import { CreateTodoInput, updateTodoInput } from "../schemas/todo";

export const getAllTodos = () => prisma.todo.findMany();

export const createTodo = (data: CreateTodoInput) =>
  prisma.todo.create({ data });

export const updateTodo = (id: number, data: updateTodoInput) =>
  prisma.todo.update({ where: { id }, data });

export const deleteTodo = (id: number) => prisma.todo.delete({ where: { id } });
