import { motion } from "motion/react";
import { AnswerFirstScene, ContentSlide, Figure, Grid, Journey, LinkChip, fadeUp } from "../design";

/** Pyramid Principle example: a drama hides the answer, an IS presentation opens with it. */
export function HateLoveSlide() {
  return (
    <ContentSlide kicker="ตัวอย่าง Pyramid Principle" title="เปิดด้วยคำตอบ แล้วค่อยขยายเหตุผล">
      <Grid cols="680px 1fr" gap="var(--s-6)" align="center">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)", alignItems: "flex-start" }}>
          <Figure
            src="/images/hate-love-series.jpg"
            alt="ละคร HL I Hate You I Love You: เผยคำใบ้ ใครฆ่านานะ!?"
            height={357}
            fit="cover"
            framed={false}
            caption="HL (I Hate You, I Love You): เผยคำใบ้ ใครฆ่านานะ!?"
          />
          <motion.div variants={fadeUp}>
            <LinkChip icon="▶️" href="https://www.youtube.com/watch?v=Wikbu8Y19hQ">
              ดูคลิปบน YouTube
            </LinkChip>
          </motion.div>
        </div>
        <Journey
          layout="focus"
          steps={[
            { tag: "1", title: "ละคร", text: "ปล่อยคำใบ้ทีละนิด เก็บเฉลยไว้ตอนจบให้ลุ้น", media: <AnswerFirstScene step={0} /> },
            { tag: "2", title: "กรรมการ", text: "ไม่อยากลุ้น รอนานก็หลุดโฟกัส", media: <AnswerFirstScene step={1} /> },
            { tag: "3", title: "งาน IS", text: "บอกคำตอบตั้งแต่ประโยคแรก แล้วค่อยให้เหตุผล", media: <AnswerFirstScene step={2} /> },
          ]}
        />
      </Grid>
    </ContentSlide>
  );
}
