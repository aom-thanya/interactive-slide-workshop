import { Card, ChatMock, ContentSlide, Grid, List, PersonaAvatar } from "../design";

/** A worked example: the persona card, then the rehearsal chat step by step. */
export function RehearsalChatSlide() {
  return (
    <ContentSlide kicker="Slide Glow-up · ซ้อมก่อนขึ้นจริง" title="ตัวอย่าง: ซ้อมกับกรรมการจำลอง">
      <Grid cols="1fr 1.7fr" gap="var(--s-6)" align="stretch">
        <Card media={<PersonaAvatar />} title="ผู้ฟังจำลอง">
          <List
            items={[
              <><b>ใคร:</b> กรรมการสอบ IS</>,
              <><b>ทำงาน:</b> ผู้บริหารฝ่ายการตลาด</>,
              <><b>รู้เรื่อง:</b> ลูกค้า ยอดขาย (ไม่ถนัดศัพท์ data)</>,
              <><b>สไตล์:</b> ชอบคำตอบสั้น ตรงประเด็น ถามเรื่องเงิน</>,
            ]}
          />
        </Card>
        <ChatMock
          manual
          compact
          messages={[
            {
              from: "user",
              text: "สมมติว่าคุณเป็นกรรมการตามการ์ดนี้ 👈 อ่านสไลด์ + script ที่แนบ 📎 แล้วบอกว่าตรงไหนงง และจะถามอะไร",
            },
            {
              from: "bot",
              text: "งงตรงสไลด์ 5: Recall คืออะไร? ส่วนคำถามที่จะถามคือ 1) ใช้โมเดลแล้วบริษัทประหยัดเงินได้เท่าไหร่ 2) ข้อมูลปี 2565–2567 ยังใช้กับตอนนี้ได้ไหม",
            },
            { from: "user", text: "แล้วควรเพิ่มหรือตัดสไลด์ไหนดี?" },
            {
              from: "bot",
              text: "➕ เพิ่ม 1 สไลด์แปล Recall เป็นภาษาธุรกิจ พร้อมตัวเลขเงินที่ประหยัดได้\n➖ สไลด์ grid search ย้ายไปภาคผนวก",
            },
          ]}
        />
      </Grid>
    </ContentSlide>
  );
}
