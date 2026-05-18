"use client";

import { createAuthClient } from "better-auth/react";

const baseURL = process.env.NEXT_PUBLIC_AUTH_URL ?? "/api/auth";

export const authClient = createAuthClient({
  baseURL,
});
