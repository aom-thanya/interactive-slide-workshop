import { motion } from "motion/react";
import { ContentSlide, DualCoding, Hint, Mark, fadeUp } from "../design";

export function DualCodingSlide() {
  return (
    <ContentSlide kicker="Example A" title="Text vs. Image: ทำไมรูปถึงจำง่ายกว่า">
      <motion.div variants={fadeUp} style={{ display: "flex", justifyContent: "center" }}>
        <DualCoding height={480} />
      </motion.div>
      <motion.p variants={fadeUp} style={{ margin: 0, textAlign: "center" }}>
        เห็น<Mark>ภาพ</Mark>คู่กับ<Mark tone="accent">คำ</Mark> สมองเก็บได้ 2 ทาง จึงจำได้ดีกว่า (Dual coding)
      </motion.p>
      <Hint>ลองกดที่น้องหมาดูสิ 🐶</Hint>
    </ContentSlide>
  );
}
