"use client";

import Link from "next/link";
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

  return "Sign-up failed. Try a different email or password.";
}

export function SignUpForm() {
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
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    try {
      const response = await authClient.signUp.email({
        name,
        email,
        password,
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
        setNotice("Account created. You can sign in now.");
      }
      await session.refetch();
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
        <label className="text-sm font-medium text-gray-900" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
          placeholder="Casey Rogers"
        />
      </div>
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
          autoComplete="new-password"
          required
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
          placeholder="At least 8 characters"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating account..." : "Create account"}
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
        Already have an account?{" "}
        <Link
          className="font-semibold text-gray-900 underline-offset-4 hover:underline"
          href="/auth/sign-in"
        >
          Sign in
        </Link>
        .
      </div>
    </form>
  );
}
