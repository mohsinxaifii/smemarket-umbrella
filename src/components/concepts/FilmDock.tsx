"use client";
import { Images } from "lucide-react";
import { EnquiryDock } from "./Enquire";
import { claimStoryboard } from "./Film";
import { WA_FILM } from "./film-data";

/** The video page's bottom bar: "Free storyboard" and WhatsApp. */
export function FilmDock() {
  return <EnquiryDock label="Free storyboard" Icon={Images} onPrimary={() => claimStoryboard()} wa={WA_FILM} />;
}
