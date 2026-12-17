import Counter from "@/components/counter";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Page",
  description: "This is the content generated for Home Page",
};

export default function Home() {
  console.log("Hello i am coming from root page component");
  return (
    <div>
      Hello World
      <Counter />
    </div>
  );
}
