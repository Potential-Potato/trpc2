import { initTRPC } from "@trpc/server";

// Create tRPC instance (run once)
const t = initTRPC.create();

export const router = t.router; // Used to create routers
export const procedure = t.procedure; // Used to create endpoints
