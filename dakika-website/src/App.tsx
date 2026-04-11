import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Concept } from "@/components/Concept";
import { Menu } from "@/components/Menu";
import { Ambiance } from "@/components/Ambiance";
import { Reservation } from "@/components/Reservation";
import { Info } from "@/components/Info";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Header />
      <main>
        <Hero />
        <Concept />
        <Menu />
        <Ambiance />
        <Reservation />
        <Info />
      </main>
      <Footer />
    </div>
  );
}
