// src/server/trpc/context.ts
import { getServerSession } from "next-auth";
import { NextApiRequest, NextApiResponse } from "next";
import { authOptions } from "../pages/api/auth/[...nextauth]";
import * as trpc from "@trpc/server";

export async function createContext({
  req,
  res,
}: {
  req: NextApiRequest;
  res: NextApiResponse;
}) {
  const session = await getServerSession(req, res, authOptions);
  return { session, req, res };
}

export type Context = trpc.inferAsyncReturnType<typeof createContext>;

// Runs on every request.

// Returned object is available in ctx inside all procedures.
