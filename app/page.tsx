import Counter from "@/components/counter";

export default function Home() {
  console.log("Hello i am coming from root page component");
  return (
    <div>
      Hello World
      <Counter />
    </div>
  );
}
