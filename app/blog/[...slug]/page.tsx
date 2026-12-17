import BackButton from "@/components/BackButton";
import Search from "./search";
import { notFound } from "next/navigation";

export default async function page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  console.log("🚀 ~ page ~ slug:", slug);

  if (slug.find((e) => e === "show-error")) {
    throw new Error("This is a custom error");
  }

  await new Promise((res, _) => setTimeout(() => res("Hello"), 3000));

  if (slug.find((e) => e === "show-not")) {
    return notFound();
  }

  return (
    <>
      <BackButton />
      <div>You Are Viewing {slug.join("/")} Blog Post</div>
      <Search />
    </>
  );
}
