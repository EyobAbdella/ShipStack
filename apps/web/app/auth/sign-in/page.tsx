import { SignInForm } from "../_components/sign-in-form";

export default function SignInPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">
            Welcome back
          </h1>
          <p className="text-sm text-gray-600">
            Sign in to continue.
          </p>
        </div>
        <div className="mt-6">
          <SignInForm />
        </div>
      </div>
    </div>
  );
}
