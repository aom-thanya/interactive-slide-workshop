import { motion } from "motion/react";
import { ContentSlide, Hint, Mark, TalkingPeople, fadeUp } from "../design";

export function RulesSlide() {
  return (
    <ContentSlide displayTitle align="center" title="กฎ">
      <TalkingPeople height={520} />
      <motion.p variants={fadeUp} style={{ margin: 0, fontSize: "var(--t-lead)" }}>
        เน้น<Mark>การพูดคุย</Mark> <Mark tone="accent">ถามความเห็น</Mark>
      </motion.p>
      <Hint>ลองกดที่ตัวการ์ตูนดูสิ 👆</Hint>
    </ContentSlide>
  );
}
