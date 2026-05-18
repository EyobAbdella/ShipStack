"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const initialNotice = "";

function getAuthErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }

  return "Sign-in failed. Check your email and password and try again.";
}

export function SignInForm() {
  const router = useRouter();
  const session = authClient.useSession();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState(initialNotice);
  const [noticeTone, setNoticeTone] = useState<"success" | "error">(
    "success",
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setNotice(initialNotice);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const rememberMe = formData.get("rememberMe") === "on";

    try {
      const response = await authClient.signIn.email({
        email,
        password,
        rememberMe,
      });
      const errorMessage =
        typeof response === "object" && response !== null && "error" in response
          ? (response as { error?: { message?: string } }).error?.message
          : undefined;

      if (errorMessage) {
        setNoticeTone("error");
        setNotice(errorMessage);
      } else {
        setNoticeTone("success");
        setNotice("Signed in. Redirecting you to your workspace next.");
      }
      await session.refetch();
      if (!errorMessage) {
        router.replace("/workspace");
      }
    } catch (error) {
      setNoticeTone("error");
      setNotice(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-900" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
          placeholder="you@shipstack.dev"
        />
      </div>
      <div className="space-y-2">
        <label
          className="text-sm font-medium text-gray-900"
          htmlFor="password"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
          placeholder="••••••••"
        />
      </div>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <label className="flex items-center gap-2">
          <input
            name="rememberMe"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300"
          />
          Remember this device
        </label>
        <span>Secure sessions enabled</span>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
      {notice ? (
        <div
          className={`rounded-md border px-3 py-2 text-sm ${
            noticeTone === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {notice}
        </div>
      ) : null}
      <div className="text-sm text-gray-600">
        New here?{" "}
        <Link
          className="font-semibold text-gray-900 underline-offset-4 hover:underline"
          href="/auth/sign-up"
        >
          Create an account
        </Link>
        .
      </div>
    </form>
  );
}
