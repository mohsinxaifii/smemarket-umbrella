import { ArrowRight } from "lucide-react";
import { waLink } from "@/lib/site";
import { Cluster } from "./Floaters";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/** The last screen: two words and two ways to reach us. */
export default function Closing({ compact = false }: { compact?: boolean }) {
  return (
    <section data-dark className={`relative isolate flex items-center overflow-hidden text-white ${compact ? "min-h-[44svh] md:min-h-[52svh]" : "min-h-[64svh] md:min-h-[80svh]"}`}>
      <Cluster layout="close" />
      <div className={`container-x relative flex flex-col items-center text-center ${compact ? "py-16 md:py-20" : "py-24 md:py-28"}`}>
        <h2 className="text-[clamp(3rem,min(9vw,16vh),9rem)] font-medium leading-[0.95] tracking-[-0.06em]">Let&apos;s talk.</h2>
        <p className="mt-6 text-[17px] text-white/50">A person replies within one business day.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="/contact" className="glow-btn group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[16px] font-medium text-black transition-colors hover:bg-white/85">
            Send a message <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a href={waLink("Hi SMEmarket, I'd like some help with my business.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 text-[16px] font-medium transition hover:border-white/60">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
