export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-4 px-6 py-16">
      <p className="text-sm tracking-[0.2em] uppercase text-[color:var(--accent)]">
        Make My Marriage
      </p>
      <h1 className="text-4xl leading-tight md:text-5xl">
        The operating system for managing an Indian wedding.
      </h1>
      <p className="max-w-xl text-lg text-black/70">
        Project scaffold is ready. Foundation modules live under{" "}
        <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm">src/</code>.
      </p>
    </main>
  );
}
