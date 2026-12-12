import { ContentSlide, Grid, PromptTip, PromptTipScene } from "../design";

/** Prompt tips learned while building this deck, with real prompts as examples. */
export function PromptTips2Slide() {
  return (
    <ContentSlide kicker="เคล็ดลับการ prompt" title="ค่อย ๆ สร้าง">
      <Grid cols={2} gap="var(--s-6)" align="stretch">
        <PromptTip
          num={3}
          title="ทำทีละนิด แล้วสั่งต่อสั้น ๆ"
          media={<PromptTipScene kind="steps" />}
          bad={<>"ทำครบ 23 หน้าให้เลย"</>}
          good={<>"ทำแค่หน้าแรกก่อน" → ตรวจ → "ทำหน้า 2 ต่อเลย"</>}
        />
        <PromptTip
          num={4}
          title="ตั้งกฎกลางก่อนผลิตจำนวนมาก"
          media={<PromptTipScene kind="rules" />}
          bad={<>ทำครบทุกหน้า แล้วค่อยตามแก้สีทีละหน้า</>}
          good={<>"คุม theme ให้ทุกหน้าเหมือนหน้าแรก set design system ให้ที"</>}
        />
      </Grid>
    </ContentSlide>
  );
}
