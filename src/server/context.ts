export const createContext = async () => {
  return {
    /* e.g., user: await getUserFromSession() */
  };
};
export type Context = Awaited<typeof createContext>;

// Runs on every request.

// Returned object is available in ctx inside all procedures.
