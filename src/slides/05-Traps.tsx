import { motion } from "motion/react";
import { Card, ContentSlide, Grid, Reveal, TrapScene, fadeUp, type TrapKind } from "../design";

const TRAPS: [TrapKind, string, string, string][] = [
  ["curse", "Curse of Knowledge", "คิดว่าคนอื่นรู้เหมือนเรา", "เติมบริบท ลดศัพท์เฉพาะ"],
  ["load", "Cognitive Load", "ข้อมูลมากเกินไป", "ตัดสิ่งที่ไม่ช่วยประเด็น"],
  ["misread", "Misinterpretation", "ผู้ฟังตีความผิด", "เขียน Headline และ Label ให้ชัด"],
];

export function TrapsSlide() {
  return (
    <ContentSlide title="3 กับดักที่ทำให้ผู้ฟังเข้าใจยาก" lead="ลองตรวจสไลด์ IS ของตัวเองจากมุมคนที่ไม่เคยเห็นงานมาก่อน">
      <Grid cols={3}>
        {TRAPS.map(([kind, title, desc, fix]) => (
          <motion.div
            key={title}
            variants={fadeUp}
            // subgrid: cards in every column share the same height
            style={{ display: "grid", gridRow: "span 2", gridTemplateRows: "subgrid", rowGap: 24 }}
          >
            <Card media={<TrapScene kind={kind} />} title={title}>
              {desc}
            </Card>
            <Reveal label="แก้ยังไงดี? กดดู">{fix}</Reveal>
          </motion.div>
        ))}
      </Grid>
    </ContentSlide>
  );
}
