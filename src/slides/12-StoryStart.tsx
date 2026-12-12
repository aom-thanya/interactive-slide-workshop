import { useState } from "react";
import { Card, ContentSlide, Grid, Hint, StoryScene, type StoryKind } from "../design";

const STEPS: { kind: StoryKind; title: string; q: string }[] = [
  { kind: "audience", title: "Audience", q: "กรรมการเป็นใคร? เขาต้องการรู้อะไร?" },
  { kind: "message", title: "Key Message", q: "อยากให้เขาจำอะไร หลังฟังเราจบ?" },
  { kind: "evidence", title: "Evidence", q: "มีข้อมูลอะไร ช่วยยืนยันประเด็น?" },
];

export function StoryStartSlide() {
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  return (
    <ContentSlide title="เริ่มจากเรื่องที่อยากเล่า" lead="ตอบ 3 ข้อนี้ให้ได้ก่อนเปิดโปรแกรมทำสไลด์">
      <Grid cols={3}>
        {STEPS.map((s, i) => (
          <Card
            key={s.title}
            tone={done[i] ? "teal" : "default"}
            onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
            media={<StoryScene kind={s.kind} />}
            title={
              <>
                {s.title} {done[i] && "✅"}
              </>
            }
          >
            {s.q}
          </Card>
        ))}
      </Grid>
      <Hint>ลองคิดคำตอบสำหรับงาน IS ของตัวเอง แล้วกดการ์ดเพื่อติ๊กว่าตอบได้แล้ว ✍️</Hint>
    </ContentSlide>
  );
}
