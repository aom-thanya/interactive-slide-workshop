import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Deck } from "./deck/Deck";
import { slides } from "./slides";
import { styleGuideSlides } from "./design/StyleGuide";
import "./styles.css";

// http://localhost:5173/?styleguide shows the design-system templates instead of the deck.
const showStyleGuide = new URLSearchParams(window.location.search).has("styleguide");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Deck slides={showStyleGuide ? styleGuideSlides : slides} />
  </StrictMode>,
);
