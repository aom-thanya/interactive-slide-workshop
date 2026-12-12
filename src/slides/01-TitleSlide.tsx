import type { SlideProps } from "../deck/types";
import { Mark, SectionSlide } from "../design";

export function TitleSlide({ next }: SlideProps) {
  return (
    <SectionSlide
      title="BEYOND SLIDES"
      subtitle={
        <>
          เปลี่ยนงาน <Mark>IS</Mark> ให้เป็นเรื่องที่คนอยากฟัง
        </>
      }
      onNext={next}
    />
  );
}
