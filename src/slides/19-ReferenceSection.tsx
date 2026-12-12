import type { SlideProps } from "../deck/types";
import { SectionSlide } from "../design";

export function ReferenceSectionSlide({ next }: SlideProps) {
  return <SectionSlide title="REFERENCE" onNext={next} />;
}
