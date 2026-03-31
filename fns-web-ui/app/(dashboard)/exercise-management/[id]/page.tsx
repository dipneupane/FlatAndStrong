import type { Metadata } from "next";
import { ContainerDetail } from "./container-detail";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Container ${id}` };
}

export default function ContainerDetailPage() {
  return <ContainerDetail />;
}
