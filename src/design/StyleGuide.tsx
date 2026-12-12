/**
 * Living style guide — open http://localhost:5173/?styleguide
 * Each slide shows one template with real content from the workshop PDF,
 * so you can see how any source slide looks once it follows the theme.
 */
import { motion } from "motion/react";
import type { SlideDef, SlideProps } from "../deck/types";
import {
  Card,
  ContentSlide,
  Figure,
  Grid,
  List,
  Mark,
  Reveal,
  SectionSlide,
  StatementSlide,
  Tile,
  fadeUp,
} from ".";

const COLORS = [
  ["--c-ink", "Ink", "หัวข้อ + เนื้อหา"],
  ["--c-ink-soft", "Ink soft", "คำอธิบายรอง"],
  ["--c-ink-muted", "Muted", "ที่มา / ตัวเลขหน้า"],
  ["--c-accent", "Orange", "hover / ชี้จุดสนใจ"],
  ["--c-teal", "Teal", "คำสำคัญ / คำตอบ"],
  ["--c-surface", "Surface", "พื้นการ์ด / กรอบรูป"],
] as const;

function Tokens() {
  return (
    <ContentSlide kicker="Design system" title="สี และ ตัวอักษร">
      <Grid cols="1fr 1fr" gap="var(--s-7)" align="start">
        <motion.div variants={fadeUp} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {COLORS.map(([v, name, use]) => (
            <div key={v} style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 16,
                  background: `var(${v})`,
                  border: "var(--border)",
                  flex: "none",
                }}
              />
              <div style={{ lineHeight: 1.3 }}>
                <div style={{ fontWeight: 700, fontSize: 28 }}>{name}</div>
                <div style={{ fontSize: 22, color: "var(--c-ink-soft)" }}>{use}</div>
              </div>
            </div>
          ))}
        </motion.div>
        <motion.div variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontFamily: "var(--f-display)", fontWeight: 800, fontSize: 88, lineHeight: 1 }}>
            DISPLAY
          </div>
          <div style={{ fontWeight: 700, fontSize: "var(--t-h2)", lineHeight: 1.2 }}>หัวข้อสไลด์</div>
          <div style={{ fontWeight: 700, fontSize: "var(--t-h3)" }}>หัวข้อการ์ด</div>
          <div style={{ fontSize: "var(--t-lead)", color: "var(--c-ink-soft)" }}>คำอธิบายใต้หัวข้อ</div>
          <div style={{ fontSize: "var(--t-body)" }}>
            เนื้อหาปกติ พร้อม <Mark>คำสำคัญ</Mark> และ <Mark tone="accent">จุดที่อยากให้สังเกต</Mark>
          </div>
        </motion.div>
      </Grid>
    </ContentSlide>
  );
}

function Statement() {
  return (
    <StatementSlide>
      ลองนึกถึง Presentation ที่เคยฟัง แล้ว<Mark tone="accent">ไม่อยากฟังต่อ</Mark>
      <br />
      อะไรทำให้คุณรู้สึกแบบนั้น?
    </StatementSlide>
  );
}

const TRAPS = [
  ["Curse of Knowledge", "คิดว่าคนอื่นรู้เหมือนเรา", "เติมบริบท ลดศัพท์เฉพาะ"],
  ["Cognitive Load", "ข้อมูลมากเกินไป", "ตัดสิ่งที่ไม่ช่วยประเด็น"],
  ["Misinterpretation", "ผู้ฟังตีความผิด", "เขียน Headline และ Label ให้ชัด"],
];

function CardsWithReveal() {
  return (
    <ContentSlide
      kicker="Template: Cards + Reveal"
      title="3 กับดักที่ทำให้ผู้ฟังเข้าใจยาก"
      lead="ลองตรวจสไลด์ IS ของตัวเองจากมุมคนที่ไม่เคยเห็นงานมาก่อน"
    >
      <Grid cols={3}>
        {TRAPS.map(([title, desc, fix]) => (
          <motion.div
            key={title}
            variants={fadeUp}
            // subgrid: cards in every column share the same height
            style={{ display: "grid", gridRow: "span 2", gridTemplateRows: "subgrid", rowGap: 24 }}
          >
            <Card title={title}>{desc}</Card>
            <Reveal label="แก้ยังไงดี? กดดู">{fix}</Reveal>
          </motion.div>
        ))}
      </Grid>
    </ContentSlide>
  );
}

function Compare() {
  return (
    <ContentSlide kicker="Example A" title="Text vs. Image">
      <Grid cols={2}>
        <Card title="Text-based">
          สัตว์สี่ขาขนาดใหญ่ มีผิวหนังสีเทา มีหูขนาดใหญ่ มีจมูกยาวเรียกว่างวง และมีงาสีขาวยื่นออกมาจากปาก
        </Card>
        <Card title="Visual-based">
          <Figure height={300} caption="(ใส่รูปช้าง)" />
        </Card>
      </Grid>
    </ContentSlide>
  );
}

const SCQA = [
  ["S", "Situation", "ตอนนี้เกิดอะไรขึ้น?"],
  ["C", "Complication", "มีปัญหาอะไร?"],
  ["Q", "Question", "เราต้องการตอบอะไร?"],
  ["A", "Answer", "คำตอบคืออะไร?"],
];

function Steps() {
  return (
    <ContentSlide kicker="Template: Steps" title="SCQA: เปิดเรื่องจากบริบทไปสู่คำตอบ" lead="ใช้วางที่มา ปัญหา และคำถามวิจัย">
      <Grid cols={4} gap="var(--s-4)">
        {SCQA.map(([l, name, q], i) => (
          <motion.div key={l} variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: 20, textAlign: "center" }}>
            <Tile tone={i === 3 ? "solid" : "teal"}>{l}</Tile>
            <div style={{ fontWeight: 700, fontSize: "var(--t-body)" }}>{name}</div>
            <div style={{ fontSize: "var(--t-small)", color: "var(--c-ink-soft)" }}>{q}</div>
          </motion.div>
        ))}
      </Grid>
    </ContentSlide>
  );
}

function ImageAndText() {
  return (
    <ContentSlide kicker="Template: Image + Text" title="Squid Game">
      <Grid cols="1fr 1.3fr" gap="var(--s-7)" align="center">
        <Figure height={560} source="https://www.netflix.com/" />
        <List
          items={[
            <><Mark>S</Mark> กีฮุนมีปัญหาหนี้สิน</>,
            <><Mark>C</Mark> เข้าร่วมเกมชิงเงินรางวัล แต่ผู้แพ้ต้องตาย</>,
            <><Mark>Q</Mark> เขาจะรอดชีวิตและชนะเกมได้หรือไม่?</>,
            <><Mark>A</Mark> ชนะเกม แต่ต้องแลกกับการสูญเสียครั้งใหญ่</>,
          ]}
        />
      </Grid>
    </ContentSlide>
  );
}

const demo = (id: string, title: string, C: (p: SlideProps) => React.ReactElement): SlideDef => ({
  id,
  title,
  component: C,
});

export const styleGuideSlides: SlideDef[] = [
  demo("sg-section", "Section", ({ next }) => (
    <SectionSlide title="STORY BEFORE SLIDES" subtitle="Template: Section divider" onNext={next} />
  )),
  demo("sg-tokens", "Tokens", Tokens),
  demo("sg-statement", "Statement", Statement),
  demo("sg-cards", "Cards + Reveal", CardsWithReveal),
  demo("sg-compare", "Compare", Compare),
  demo("sg-steps", "Steps", Steps),
  demo("sg-image", "Image + Text", ImageAndText),
];
