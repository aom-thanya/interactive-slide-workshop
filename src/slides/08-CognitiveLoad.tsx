import { Card, ContentSlide, Grid, LoadHead } from "../design";

export function CognitiveLoadSlide() {
  return (
    <ContentSlide align="center" title="ลดภาระการประมวลผลของผู้ฟัง">
      <Grid cols={2} gap="var(--s-5)">
        <Card tone="bad" title="Cognitive Overload">
          <LoadHead mode="overload" height={380} />
          <p style={{ margin: 0, textAlign: "center" }}>ข้อมูลเยอะเกิน สมองรับไม่ไหว</p>
        </Card>
        <Card tone="teal" title="Reduced Load">
          <LoadHead mode="calm" height={380} />
          <p style={{ margin: 0, textAlign: "center" }}>ส่งทีละประเด็น เข้าใจง่าย</p>
        </Card>
      </Grid>
    </ContentSlide>
  );
}
