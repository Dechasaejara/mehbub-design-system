import { redirect } from "next/navigation";

export function generateStaticParams() {
  return [{ slug: "button" }];
}

export default async function LegacyComponentStudioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/components/${slug}/`);
}
