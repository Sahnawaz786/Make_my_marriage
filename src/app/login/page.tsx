import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-4 px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-primary">
        Log in
      </h1>
      <p className="text-on-surface-variant">Coming next after homepage.</p>
      <Link href="/" className="text-secondary underline">
        Back to homepage
      </Link>
    </main>
  );
}
