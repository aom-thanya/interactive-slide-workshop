import { ContentSlide, Grid, PromptTip, PromptTipScene } from "../design";

/** Prompt tips learned while building this deck, with real prompts as examples. */
export function PromptTips3Slide() {
  return (
    <ContentSlide kicker="เคล็ดลับการ prompt" title="สั่งแก้ให้ตรงใจ">
      <Grid cols={2} gap="var(--s-6)" align="stretch">
        <PromptTip
          num={5}
          title="บอกอาการที่เห็น ด้วยภาษาตัวเอง"
          media={<PromptTipScene kind="symptom" />}
          bad={<>"มี bug แก้ให้หน่อย"</>}
          good={<>"ตอนกดทายสิ มันไม่ขึ้นอ่ะ"</>}
        />
        <PromptTip
          num={6}
          title="บอกให้ชัดว่าอยากได้แบบไหน"
          media={<PromptTipScene kind="specific" />}
          bad={<>"ทำให้สวยขึ้นหน่อย"</>}
          good={<>"หน้า 5 อยากให้มี flat vector น่ารักๆ อธิบายแต่ละข้อ"</>}
        />
      </Grid>
    </ContentSlide>
  );
}
