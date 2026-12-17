"use client";

import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const currentPath = usePathname();
  const router = useRouter();
  return (
    <div className="flex justify-center border-amber-200 bg-amber-50 rounded-2xl text-black">
      <h1>You are currently in this path = {currentPath}</h1>
      <button onClick={() => router.push("/")}>Back</button>
    </div>
  );
}
