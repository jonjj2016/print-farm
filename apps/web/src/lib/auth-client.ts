import { createAuthClient } from "better-auth/react";

const {
  signIn,
  signUp,
  signOut,
  useSession,
  getSession,
} = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
});

export { signIn, signUp, signOut, useSession, getSession };
