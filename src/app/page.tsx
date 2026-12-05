import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Numbers from "@/components/home/Numbers";
import HowItWorks from "@/components/home/HowItWorks";
import Compare from "@/components/home/Compare";
import DealFlow from "@/components/home/DealFlow";
import FeeCalc from "@/components/home/FeeCalc";
import ForWho from "@/components/home/ForWho";
import Faq from "@/components/home/Faq";
import { FAQ } from "@/lib/site";

/**
 * Written for a first-time visitor. In order:
 * what this is → everything we do → why it matters → how it works →
 * how it's different → why it's safe → what selling costs → who it's for → questions.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Numbers />
      <HowItWorks />
      <Compare />
      <DealFlow />
      <FeeCalc />
      <ForWho />
      <Faq items={FAQ} tone="bg-paper-2" />
    </>
  );
}
