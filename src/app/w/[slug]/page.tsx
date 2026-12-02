type WebsitePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PublicWeddingWebsitePage({
  params,
}: WebsitePageProps) {
  const { slug } = await params;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl">Wedding website</h1>
      <p className="mt-2 text-black/70">
        Public website surface placeholder for{" "}
        <span className="font-medium">{slug}</span>.
      </p>
    </main>
  );
}
