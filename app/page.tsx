import Counter from "@/components/counter";
import Navbar from "@/components/navbar";

export default function Home() {
  console.log("Hello i am coming from root page component");
  return (
    <div>
      <Navbar nav1Name="Custom Page Nav" />
      Hello World
      <Counter />
    </div>
  );
}
