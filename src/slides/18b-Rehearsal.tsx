import { ContentSlide, Journey, RehearsalScene } from "../design";

/** Rehearse with a pretend audience: persona → send slides + script → what confuses them → revise. */
export function RehearsalSlide() {
  return (
    <ContentSlide kicker="Slide Glow-up · ซ้อมก่อนขึ้นจริง" title="ซ้อมพรีเซนต์กับผู้ฟังจำลอง" lead="ให้ AI สวมบทเป็นผู้ฟัง แล้วบอกเราว่าตรงไหนงง">
      <Journey
        layout="focus"
        steps={[
          {
            tag: "1",
            title: "ตั้งผู้ฟัง",
            text: "บอก AI ว่าผู้ฟังเป็นใคร ทำงานอะไร รู้เรื่องอะไร และชอบฟังแบบไหน",
            media: <RehearsalScene step={0} />,
          },
          {
            tag: "2",
            title: "ส่งสไลด์ + script",
            text: "ให้ AI อ่านทั้งสไลด์และสิ่งที่เราจะพูด เหมือนผู้ฟังได้ฟังจริง",
            media: <RehearsalScene step={1} />,
          },
          {
            tag: "3",
            title: "ถามว่างงตรงไหน",
            text: "ตรงไหนไม่เข้าใจ? จะถามอะไรเรา? ได้คำถามมาเตรียมคำตอบล่วงหน้า",
            media: <RehearsalScene step={2} />,
          },
          {
            tag: "4",
            title: "ปรับสไลด์",
            text: "งงตรงไหน เพิ่มสไลด์อธิบาย ส่วนไหนไม่จำเป็น ตัดออก แล้วซ้อมใหม่",
            media: <RehearsalScene step={3} />,
          },
        ]}
      />
    </ContentSlide>
  );
}
