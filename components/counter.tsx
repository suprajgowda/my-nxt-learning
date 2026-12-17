"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [clicked, setClicked] = useState(false);

  return (
    <div>
      <button
        className="bg-blue-500 text-white hover:bg-blue-600 cursor-pointer px-4 py-2 rounded-md"
        onClick={() => {
          setCount((prev) => prev + 1);
          setClicked(true);
        }}
      >
        counter : {count}
      </button>

      {clicked && <p>Yay !!!!! you clicked the button!!!!</p>}
      {count > 10 && <p>You really like clicking this button huh !</p>}
    </div>
  );
}
