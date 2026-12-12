import type { SlideDef } from "../deck/types";
import { TitleSlide } from "./01-TitleSlide";
import { HelloSlide } from "./02-Hello";
import { RulesSlide } from "./03-Rules";
import { BadPresentationSlide } from "./04-BadPresentation";
import { TrapsSlide } from "./05-Traps";
import { TrapCurseSlide } from "./05b-TrapCurse";
import { TrapLoadSlide } from "./05c-TrapLoad";
import { TrapMisreadSlide } from "./05d-TrapMisread";
import { CommunicationSlide } from "./06-Communication";
import { AudienceSlide } from "./07-Audience";
import { AudienceVideoSlide } from "./07b-AudienceVideo";
import { CognitiveLoadSlide } from "./08-CognitiveLoad";
import { TextVsImageSlide } from "./09-TextVsImage";
import { DualCodingSlide } from "./10-DualCoding";
import { StorySectionSlide } from "./11-StorySection";
import { StoryStartSlide } from "./12-StoryStart";
import { ScqaSlide } from "./13-SCQA";
import { SquidGameSlide } from "./14-SquidGame";
import { PyramidSlide } from "./15-Pyramid";
import { HateLoveSlide } from "./16-HateLove";
import { ClaudeSectionSlide } from "./17-ClaudeSection";
import { DesignCritiqueSlide } from "./18-DesignCritique";
import { PrepContextSlide } from "./17b-PrepContext";
import { RehearsalSlide } from "./18b-Rehearsal";
import { RehearsalChatSlide } from "./18c-RehearsalChat";
import { PromptTips1Slide } from "./18b-PromptTips1";
import { PromptTips2Slide } from "./18c-PromptTips2";
import { PromptTips3Slide } from "./18d-PromptTips3";
import { ReferenceSectionSlide } from "./19-ReferenceSection";
import { ReferencesSlide } from "./20-References";

/** Slide order. To add a slide: create src/slides/NN-Name.tsx and add it here. */
export const slides: SlideDef[] = [
  { id: "title", title: "Beyond Slides", component: TitleSlide },
  { id: "hello", title: "Hello!", component: HelloSlide },
  { id: "rules", title: "กฎ", component: RulesSlide },
  { id: "bad-presentation", title: "Presentation ที่ไม่อยากฟัง", component: BadPresentationSlide },
  { id: "communication", title: "การสื่อสาร", component: CommunicationSlide },
  { id: "audience", title: "This is your ผู้รับสาร", component: AudienceSlide },
  { id: "cognitive-load", title: "ลดภาระการประมวลผล", component: CognitiveLoadSlide },
  { id: "audience-video", title: "พูดคำตามอารมณ์", component: AudienceVideoSlide },
  { id: "text-vs-image", title: "Text vs Image", component: TextVsImageSlide },
  { id: "dual-coding", title: "Dual coding", component: DualCodingSlide },
  { id: "traps", title: "3 กับดัก", component: TrapsSlide },
  { id: "trap-curse", title: "กับดัก 1: Curse of Knowledge", component: TrapCurseSlide },
  { id: "trap-load", title: "กับดัก 2: Cognitive Load", component: TrapLoadSlide },
  { id: "trap-misread", title: "กับดัก 3: Misinterpretation", component: TrapMisreadSlide },
  { id: "story-section", title: "Story before slides", component: StorySectionSlide },
  { id: "story-start", title: "เริ่มจากเรื่องที่อยากเล่า", component: StoryStartSlide },
  { id: "scqa", title: "SCQA", component: ScqaSlide },
  { id: "squid-game", title: "Squid Game", component: SquidGameSlide },
  { id: "pyramid", title: "Pyramid Principle", component: PyramidSlide },
  { id: "hate-love", title: "ตัวอย่าง Pyramid", component: HateLoveSlide },
  { id: "claude-section", title: "Slide Glow-up", component: ClaudeSectionSlide },
  { id: "prep-context", title: "เตรียมเนื้อหาให้ครบ 5 ข้อ", component: PrepContextSlide },
  { id: "prompt-tips-1", title: "เคล็ดลับ prompt: เริ่มให้ถูก", component: PromptTips1Slide },
  { id: "prompt-tips-2", title: "เคล็ดลับ prompt: ค่อย ๆ สร้าง", component: PromptTips2Slide },
  { id: "prompt-tips-3", title: "เคล็ดลับ prompt: สั่งแก้ให้ตรงใจ", component: PromptTips3Slide },
  { id: "design-critique", title: "Design critique", component: DesignCritiqueSlide },
  { id: "rehearsal", title: "ซ้อมพรีเซนต์กับผู้ฟังจำลอง", component: RehearsalSlide },
  { id: "rehearsal-chat", title: "ตัวอย่าง: ซ้อมกับกรรมการจำลอง", component: RehearsalChatSlide },
  { id: "reference-section", title: "Reference", component: ReferenceSectionSlide },
  { id: "references", title: "แหล่งแรงบันดาลใจ", component: ReferencesSlide },
];
