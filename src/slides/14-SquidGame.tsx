import { ContentSlide, Figure, GameStoryScene, Grid, Journey } from "../design";

/** Squid Game as an SCQA example: the poster + the story told one stop at a time. */
export function SquidGameSlide() {
  return (
    <ContentSlide kicker="ตัวอย่าง SCQA" title="Squid Game">
      <Grid cols="400px 1fr" gap="var(--s-6)" align="center">
        <Figure src="/images/squid-game.jpeg" alt="โปสเตอร์ Squid Game" height={590} framed={false} caption="Squid Game (Netflix)" />
        <Journey
          layout="focus"
          steps={[
            { tag: "S", title: "Situation", text: "กีฮุนมีปัญหาหนี้สิน", media: <GameStoryScene step={0} /> },
            { tag: "C", title: "Complication", text: "เขาเข้าร่วมเกมชิงเงินรางวัล แต่ผู้แพ้ต้องตาย", media: <GameStoryScene step={1} /> },
            { tag: "Q", title: "Question", text: "เขาจะรอดชีวิตและชนะเกมได้หรือไม่?", media: <GameStoryScene step={2} /> },
            { tag: "A", title: "Answer", text: "เขาชนะเกม แต่ต้องแลกกับการสูญเสียครั้งใหญ่", media: <GameStoryScene step={3} /> },
          ]}
        />
      </Grid>
    </ContentSlide>
  );
}
