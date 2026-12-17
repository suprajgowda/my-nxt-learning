import BackButton from "@/components/BackButton";
import Search from "./search";

export default async function page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  console.log("🚀 ~ page ~ slug:", slug);
  return (
    <>
      <BackButton />
      <div>You Are Viewing {slug.join("/")} Blog Post</div>
      <Search />
    </>
  );
}
