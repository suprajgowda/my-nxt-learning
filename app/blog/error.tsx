"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <>
      <div>Something went wrong! and this is the custom page of blog post</div>
      <button onClick={() => reset()}>Reset</button>
    </>
  );
}
