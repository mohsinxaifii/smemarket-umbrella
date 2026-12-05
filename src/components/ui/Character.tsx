import type { CSSProperties } from "react";
import CAST_DATA from "@/lib/cast.json";

/** Former Open Peeps cast: the names and types remain so call sites keep compiling; see Character below. */
export type Mood = keyof typeof CAST_DATA.faces;
export type Cast = keyof typeof CAST_DATA.cast;
export type Body = "Shirt" | "Paper" | "Device" | "PointingUp" | "Coffee" | "Explaining";

import { ServiceTile, type ORDER } from "@/components/home/Floaters";

type Slug = (typeof ORDER)[number];

/**
 * The site no longer draws people: each "character" is now the glass tile of the service that person stood for,
 * so every page shares the home page's floating tiles. The props are kept so existing call sites still work.
 */
const SERVICE_OF: Partial<Record<string, Slug>> = {
  zara: "marketing",
  noor: "marketing",
  karim: "advisory",
  rashid: "advisory",
  lina: "advisory",
  james: "directory",
  hana: "directory",
  priya: "directory",
  faisal: "training",
};
const slugOf = (who: string): Slug => SERVICE_OF[who] ?? "marketing";

export default function Character({
  who,
  size = 200,
  className,
  style,
}: {
  who: Cast;
  mood?: Mood;
  body?: Body;
  size?: number;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
}) {
  return (
    <div aria-hidden className={`grid place-items-center ${className ?? ""}`} style={{ width: size, height: size, ...style }}>
      <span className="block aspect-square w-[58%]">
        <ServiceTile slug={slugOf(who)} />
      </span>
    </div>
  );
}

/** A small glass tile, in the place a round character avatar used to be. */
export function Avatar({ size = 96, className = "", who }: Omit<Parameters<typeof Character>[0], "size" | "className"> & { size?: number; tone?: string; className?: string }) {
  return (
    <span aria-hidden className={`block shrink-0 rounded-[30%] bg-black/70 backdrop-blur-md ${className}`} style={{ width: size, height: size }}>
      <ServiceTile slug={slugOf(who)} />
    </span>
  );
}
