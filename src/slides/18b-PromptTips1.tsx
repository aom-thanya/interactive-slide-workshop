import { ContentSlide, Grid, PromptTip, PromptTipScene } from "../design";

/** Prompt tips learned while building this deck, with real prompts as examples. */
export function PromptTips1Slide() {
  return (
    <ContentSlide kicker="เคล็ดลับการ prompt" title="เริ่มให้ถูก">
      <Grid cols={2} gap="var(--s-6)" align="stretch">
        <PromptTip
          num={1}
          title="บอกบริบทให้ครบในประโยคแรก"
          media={<PromptTipScene kind="context" />}
          bad={<>"ทำสไลด์ให้หน่อย"</>}
          good={<>"ทำ interactive slide ด้วย React + TypeScript พื้นหลังสีขาว เอาไปสอนเด็ก"</>}
        />
        <PromptTip
          num={2}
          title="แนบไฟล์เนื้อหาไปเลย"
          media={<PromptTipScene kind="attach" />}
          bad={<>พิมพ์เนื้อหาเองทีละหน้า ยาวเป็นหน้า ๆ</>}
          good={<>"เนื้อหาที่จะให้ใส่ อยู่ในไฟล์นี้" + 📎 แนบ PDF</>}
        />
      </Grid>
    </ContentSlide>
  );
}
