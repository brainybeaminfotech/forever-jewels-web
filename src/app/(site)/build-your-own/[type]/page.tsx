import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUILDERS } from "@/data/build-your-own";
import { pageMetadata } from "@/lib/seo";

interface BuildYourOwnPageProps {
  params: Promise<{ type: string }>;
}

export function generateStaticParams() {
  return BUILDERS.map(({ slug }) => ({ type: slug }));
}

export async function generateMetadata({ params }: BuildYourOwnPageProps): Promise<Metadata> {
  const { type } = await params;
  const builder = BUILDERS.find(({ slug }) => slug === type);
  if (!builder) return {};
  return pageMetadata({
    title: builder.title,
    description: builder.description,
    path: `/build-your-own/${builder.slug}`,
  });
}

export default async function BuildYourOwnPage({ params }: BuildYourOwnPageProps) {
  const { type } = await params;
  const builder = BUILDERS.find(({ slug }) => slug === type);
  if (!builder) notFound();

  return (
    // Exactly one screen tall, with padding matching the fixed header's height, so the builder
    // fills the space beneath it. Its options list is taller than any screen and scrolls inside
    // the iframe — don't add scrolling="no", it would make most options unreachable.
    <section className="h-dvh min-h-160 bg-white pt-17 sm:pt-18 lg:pt-40">
      <h1 className="sr-only">{builder.title}</h1>
      <iframe
        key={builder.slug}
        src={builder.embedUrl}
        title={builder.title}
        allow="fullscreen"
        className="block h-full w-full border-0"
      />
    </section>
  );
}
