/** Plain reading page for About, Privacy and Terms. */
export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <div className="mt-10 space-y-5 text-lg leading-relaxed [&_h2]:pt-5 [&_h2]:text-2xl">
        {children}
      </div>
    </main>
  );
}
