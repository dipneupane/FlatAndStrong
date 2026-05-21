import { UnauthorizedContent } from "./unauthorized-content";

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-linear-to-br from-background to-muted/50">
      <UnauthorizedContent error={error ?? null} />
    </div>
  );
}
