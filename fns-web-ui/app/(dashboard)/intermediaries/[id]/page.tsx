import type { Metadata } from "next";
import { IntermediaryDetail } from "./intermediary-detail";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Intermediary ${id}` };
}

export default async function IntermediaryDetailPage({ params, searchParams }: Props) {
  const [{ id }, { tab }] = await Promise.all([params, searchParams]);
  const defaultTab =
    tab === "suppliers" || tab === "locations" ? tab : "overview";

  return <IntermediaryDetail id={Number(id)} defaultTab={defaultTab} />;
}
