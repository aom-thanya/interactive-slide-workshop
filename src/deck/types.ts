import type { ComponentType } from "react";

/** Props every slide receives from the Deck. */
export interface SlideProps {
  /** Go to the next slide (e.g. from an on-slide button). */
  next: () => void;
  /** Go to the previous slide. */
  prev: () => void;
}

export interface SlideDef {
  id: string;
  /** Short label shown in the slide counter tooltip. */
  title: string;
  component: ComponentType<SlideProps>;
}
