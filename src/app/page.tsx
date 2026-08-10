import Image from "next/image";
import { Header } from "./components/Header/Header";
import Addtask from "./components/AddTask/Addtask";
import { ToDos } from "./components/ToDos/ToDos";
import Hero from "./components/Hero/Hero";

export default function Home() {
  return (
    <div className="size-full flex flex-col gap-8 items-center justify-center">
      <main>
        <Hero />
        <Addtask />
      </main>
    </div>
  );
}
