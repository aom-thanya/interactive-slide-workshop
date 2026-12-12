/**
 * Design system entry point. Slides import everything from here:
 *   import { ContentSlide, Grid, Card, Mark } from "../design";
 * See DESIGN.md for the rules.
 */
export { SectionSlide } from "./components/SectionSlide";
export { ContentSlide, StatementSlide } from "./components/ContentSlide";
export { PillButton } from "./components/PillButton";
export { Mark, Grid, Card, Tile, Reveal, Figure, SourceLink, List, Emoji, LinkChip, Hint, VideoEmbed } from "./components/Blocks";
export { IdeaBoard } from "./components/IdeaBoard";
export { ActionButton, Display, LinkCard, StepList, Pyramid, ChatMock, PopOnClick, Journey, PromptTip, Compare, MockSlide, MockBars, ContextBuilder } from "./components/Interactive";
export type { PyramidLevel, ChatMessage, JourneyStep, CompareSide, MockBar, ContextItem } from "./components/Interactive";
export { TalkingPeople } from "./illustrations/TalkingPeople";
export { Character } from "./illustrations/Character";
export { CommModel } from "./illustrations/CommModel";
export { LoadHead } from "./illustrations/LoadHead";
export { Elephant } from "./illustrations/Elephant";
export { DualCoding } from "./illustrations/DualCoding";
export { TrapScene } from "./illustrations/TrapScene";
export type { TrapKind } from "./illustrations/TrapScene";
export { StoryScene } from "./illustrations/StoryScene";
export type { StoryKind } from "./illustrations/StoryScene";
export { ScqaScene } from "./illustrations/ScqaScene";
export type { ScqaKind } from "./illustrations/ScqaScene";
export { GameStoryScene } from "./illustrations/GameStoryScene";
export { AnswerFirstScene } from "./illustrations/AnswerFirstScene";
export { PyramidScene } from "./illustrations/PyramidScene";
export { CritiqueScene } from "./illustrations/CritiqueScene";
export { RehearsalScene, PersonaAvatar } from "./illustrations/RehearsalScene";
export { PromptTipScene } from "./illustrations/PromptTipScene";
export type { PromptTipKind } from "./illustrations/PromptTipScene";
export * from "./motion";
