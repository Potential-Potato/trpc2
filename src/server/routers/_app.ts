import { router } from "../trpc.server";
import { todoRouter } from "./todo";

export const appRouter = router({
  todo: todoRouter,
});

export type AppRouter = typeof appRouter; // Shared with client for type safety
