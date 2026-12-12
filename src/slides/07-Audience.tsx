import { ContentSlide, Display, Figure, Grid, Hint, Mark, PopOnClick } from "../design";

export function AudienceSlide() {
  return (
    <ContentSlide>
      <Grid cols="1fr 1fr" gap="var(--s-7)" align="center">
        <PopOnClick words={["อุกะ!", "อุ๊กะ!", "อุก้าาา!", "เจี๊ยก!"]} sound="/audio/fahhhhhhhhhhhhhh.mp3">
          <Figure src="/images/audience.png" alt="ภาพมีม: หวนคืนสู่วานรกันทั้งประเทศ" height={780} framed={false} caption="ภาพ: Extreme IT" />
        </PopOnClick>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-5)" }}>
          <Display>
            THIS IS
            <br />
            YOUR <Mark tone="accent">ผู้รับสาร</Mark>
          </Display>
          <Hint>ลองกดที่รูปดูสิ 🐒🔊</Hint>
        </div>
      </Grid>
    </ContentSlide>
  );
}
