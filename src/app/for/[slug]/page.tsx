import { notFound } from "next/navigation";
import { GuidePage } from "@/components/guide-page";
import { audiences } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return audiences.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = audiences.find(({ id }) => id === slug);
  if (!guide) notFound();
  return pageMetadata(guide.heading, guide.description, `/for/${slug}`);
}

export default async function AudiencePage({ params }: Props) {
  const { slug } = await params;
  const guide = audiences.find(({ id }) => id === slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} eyebrow={guide.title} detailHeading="How to coordinate service"
    indexLink={{ href: "/for", label: "Who we serve" }} />;
}
