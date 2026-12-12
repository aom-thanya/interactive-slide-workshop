import { motion } from "motion/react";
import { ContentSlide, Grid, ScqaScene, Tile, fadeUp, type ScqaKind } from "../design";

const SCQA: [string, string, string, ScqaKind][] = [
  ["S", "Situation", "ตอนนี้เกิดอะไรขึ้น?", "situation"],
  ["C", "Complication", "มีปัญหาอะไร?", "complication"],
  ["Q", "Question", "เราต้องการตอบอะไร?", "question"],
  ["A", "Answer", "คำตอบคืออะไร?", "answer"],
];

export function ScqaSlide() {
  return (
    <ContentSlide title="SCQA: เปิดเรื่องจากบริบทไปสู่คำตอบ" lead="ใช้วางที่มา ปัญหา และคำถามวิจัย">
      <Grid cols={4} gap="var(--s-4)">
        {SCQA.map(([letter, name, q, kind], i) => (
          <motion.div key={letter} variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: 20, textAlign: "center" }}>
            <ScqaScene kind={kind} />
            <Tile tone={i === 3 ? "solid" : "teal"}>{letter}</Tile>
            <div style={{ fontWeight: 700 }}>{name}</div>
            <div style={{ fontSize: "var(--t-small)", color: "var(--c-ink-soft)" }}>{q}</div>
          </motion.div>
        ))}
      </Grid>
    </ContentSlide>
  );
}
