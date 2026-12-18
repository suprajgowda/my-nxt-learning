"use client";

import { useState } from "react";

export default function LikeProduct({ productId }: { productId: number }) {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => {
        setLiked((liked) => !liked);
        console.log(`Liked product with ID: ${productId}`);
      }}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
    >
      {liked ? "Unlike" : "Like"}
    </button>
  );
}
