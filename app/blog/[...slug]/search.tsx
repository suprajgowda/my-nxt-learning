"use client";

import { useSearchParams } from "next/navigation";

export default function Search() {
  const queryParamValues = useSearchParams();
  const query = queryParamValues.get("query");
  const limit = queryParamValues.get("limit");
  console.log("🚀 ~ page ~ queryParamValues:", queryParamValues);
  console.log("🚀 ~ Search ~ query:", query);
  console.log("🚀 ~ Search ~ limit:", limit);
  return <div>The Search Data = {JSON.stringify({ query, limit })}</div>;
}
