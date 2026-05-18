"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function SessionCard() {
  const session = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
      await session.refetch();
    } finally {
      setIsSigningOut(false);
    }
  };

  const user = session.data?.user;

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-4 text-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            Session
          </p>
          {session.isPending ? (
            <p className="mt-2 text-gray-600">Checking session...</p>
          ) : user ? (
            <div className="mt-2 space-y-1">
              <p className="text-base font-semibold text-gray-900">
                {user.name || "Signed in"}
              </p>
              <p className="text-gray-600">{user.email}</p>
            </div>
          ) : (
            <p className="mt-2 text-gray-600">No active session.</p>
          )}
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={!user || isSigningOut}
          className="rounded-md border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSigningOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
      {session.error ? (
        <p className="mt-4 text-xs text-red-600">
          Session check failed. Refresh or sign in again.
        </p>
      ) : null}
    </section>
  );
}
