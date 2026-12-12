import { useState } from "react";
import { ContentSlide, Grid, Pyramid, PyramidScene } from "../design";

export function PyramidSlide() {
  const [level, setLevel] = useState<number | null>(null);
  return (
    <ContentSlide title="Pyramid Principle: เริ่มจากคำตอบ" lead="ตามด้วยเหตุผล แล้วใช้ข้อมูลยืนยัน">
      <Grid cols="1.6fr 1fr" gap="var(--s-6)" align="center">
        <Pyramid
          onSelect={setLevel}
          levels={[
            { title: "Answer", sub: "ข้อสรุปหลัก", ask: "Answer first" },
            { title: "Supporting Arguments", sub: "เหตุผลสนับสนุน", ask: "Why?" },
            { title: "Supporting Evidence", sub: "ข้อมูลและผลการทดลอง", ask: "How do we know?" },
          ]}
        />
        {/* the picture follows the level that was clicked */}
        <PyramidScene level={level} />
      </Grid>
    </ContentSlide>
  );
}
