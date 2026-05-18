import { SignUpForm } from "../_components/sign-up-form";

export default function SignUpPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">
            Create your account
          </h1>
          <p className="text-sm text-gray-600">
            Get started in minutes. Email verification can be enabled later.
          </p>
        </div>
        <div className="mt-6">
          <SignUpForm />
        </div>
      </div>
    </div>
  );
}
