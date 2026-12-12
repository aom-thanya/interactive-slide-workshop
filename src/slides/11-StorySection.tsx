import type { SlideProps } from "../deck/types";
import { SectionSlide } from "../design";

export function StorySectionSlide({ next }: SlideProps) {
  return <SectionSlide title="STORY BEFORE SLIDES" onNext={next} />;
}
