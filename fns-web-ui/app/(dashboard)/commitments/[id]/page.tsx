import type { Metadata } from "next";
import { CommitmentDetail } from "@/app/(dashboard)/commitments/[id]/commitment-detail";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Commitment ${id}` };
}

export default function CommitmentDetailPage() {
  return <CommitmentDetail />;
}
