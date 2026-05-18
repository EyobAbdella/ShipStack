import { SessionCard } from "../auth/_components/session-card";

export default function WorkspacePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            Workspace
          </p>
          <h1 className="text-2xl font-semibold text-gray-900">
            You are signed in.
          </h1>
          <p className="text-sm text-gray-600">
            This is the first authenticated landing page for ShipStack.
          </p>
        </div>
        <div className="mt-6">
          <SessionCard />
        </div>
      </section>
    </div>
  );
}