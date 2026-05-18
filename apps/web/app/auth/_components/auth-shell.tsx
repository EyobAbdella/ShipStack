export function AuthShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6 py-10">
        <main className="w-full">{children}</main>
      </div>
    </div>
  );
}
