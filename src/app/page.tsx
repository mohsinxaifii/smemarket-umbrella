import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import Quotes from "@/components/home/Quotes";
import Closing from "@/components/home/Closing";
import Floaters from "@/components/home/Floaters";

/** One flowing page: four coloured shapes (one per service) travel down through every section. Equal weight for all four. */
export default function Home() {
  return (
    <div className="relative isolate bg-black text-white">
      <div aria-hidden className="page-grain" />
      <Floaters />
      <div className="relative z-[1]">
        <Hero />
        <Services />
        <WhoWeHelp />
        <Quotes />
        <Closing />
      </div>
    </div>
  );
}
