import { ReactNode } from "react";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div>This is the About Us Layout</div>
      <div>{children}</div>
    </div>
  );
}
