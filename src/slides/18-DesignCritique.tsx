import { motion } from "motion/react";
import {
  ChatMock,
  ContentSlide,
  CritiqueScene,
  Grid,
  LinkCard,
  fadeUp,
} from "../design";

export function DesignCritiqueSlide() {
  return (
    <ContentSlide kicker="Slide Glow-up" title="ให้ Claude ช่วยตรวจสไลด์">
      <Grid cols="1fr 1.2fr" gap="var(--s-6)" align="start">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--s-5)",
          }}
        >
          <LinkCard
            icon="🎨"
            title="Design plugin"
            href="https://claude.ai/plugins/id/afe29730-8d0c-470c-801a-a52a510c0510%40anthropic-plugin-directory"
          >
            ช่วยงานออกแบบ: design critique, design system, UX writing,
            accessibility audit, research synthesis และ dev handoff
          </LinkCard>
          <motion.div variants={fadeUp}>
            <CritiqueScene />
          </motion.div>
        </div>
        <ChatMock
          messages={[
            {
              from: "user",
              text: "น้องใช้ skill design critique ตรวจความสวยงามที",
            },
            {
              from: "bot",
              text: "ได้เลย! เดี๋ยวดู hierarchy สี ตัวอักษร และความอ่านง่ายให้นะ ✨",
            },
          ]}
        />
      </Grid>
    </ContentSlide>
  );
}
