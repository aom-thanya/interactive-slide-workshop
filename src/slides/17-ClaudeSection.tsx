import type { SlideProps } from "../deck/types";
import { SectionSlide } from "../design";

export function ClaudeSectionSlide({ next }: SlideProps) {
  return <SectionSlide title="SLIDE GLOW-UP" onNext={next} />;
}
