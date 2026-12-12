import { ContentSlide, Grid, LinkCard } from "../design";

export function ReferencesSlide() {
  return (
    <ContentSlide kicker="Reference" title="หาแรงบันดาลใจทำสไลด์">
      <Grid cols={2} gap="var(--s-4)">
        <LinkCard icon="🅱️" title="Behance" href="https://www.behance.net/search/projects?search=presentation+design">
          ผลงาน presentation design จากนักออกแบบทั่วโลก
        </LinkCard>
        <LinkCard icon="🏀" title="Dribbble" href="https://dribbble.com/search/presentation-design">
          ไอเดีย layout สี และกราฟิกสำหรับสไลด์
        </LinkCard>
        <LinkCard icon="📊" title="Pitch" href="https://pitch.com/templates/collections/Pitch-deck">
          เทมเพลต pitch deck พร้อมใช้
        </LinkCard>
        <LinkCard icon="🧩" title="Slideworks" href="https://slideworks.io/">
          สไลด์สไตล์ที่ปรึกษา ใช้ร่วมกับ AI อย่าง Claude ได้
        </LinkCard>
      </Grid>
    </ContentSlide>
  );
}
