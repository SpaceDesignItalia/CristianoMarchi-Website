import Hero from "./Hero";
import Info from "./Info";
import ExtraServices from "./ExtraServices";
import Gallery from "./Gallery";

export default function Home() {
  return (
    <main className="bg-primary-foreground">
      <Hero />
      <ExtraServices />
      <Info />
      <Gallery />
    </main>
  );
}
