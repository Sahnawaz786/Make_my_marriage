type GalleryPageProps = {
  params: Promise<{ token: string }>;
};

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { token } = await params;

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-3xl">Wedding gallery</h1>
      <p className="mt-2 text-black/70">
        Token-protected gallery surface placeholder.
      </p>
      <p className="mt-4 text-xs text-black/40">Token length: {token.length}</p>
    </main>
  );
}
