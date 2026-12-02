import { redirect } from "next/navigation";

const slugMap: Record<string, string> = {
  primary: "button",
  secondary: "button",
  ghost: "button",
};

export function generateStaticParams() {
  return Object.keys(slugMap).map((slug) => ({ slug }));
}

export default async function LegacyButtonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/components/${slugMap[slug] ?? "button"}`);
}
