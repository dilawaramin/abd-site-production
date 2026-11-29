import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guide-page";
import { equipment } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return equipment.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = equipment.find(({ id }) => id === slug);
  if (!guide) notFound();
  return pageMetadata(`${guide.heading} in Toronto`, guide.description, `/equipment/${slug}`);
}

export default async function EquipmentDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = equipment.find(({ id }) => id === slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} eyebrow="Equipment we service" detailHeading="Service and visit preparation"
    indexLink={{ href: "/equipment", label: "All equipment" }} />;
}
