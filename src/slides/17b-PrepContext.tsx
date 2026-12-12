import { ContentSlide, ContextBuilder } from "../design";

/** Before making slides: give the AI 5 pieces of context, the prompt builds itself. */
export function PrepContextSlide() {
  return (
    <ContentSlide kicker="Slide Glow-up · ก่อนเริ่มทำสไลด์" title="เตรียมเนื้อหาให้ครบ 5 ข้อ" lead="บอก context ให้ AI ก่อน แล้วค่อยให้ช่วยวางโครงเรื่อง">
      <ContextBuilder
        intro="ช่วยวางโครงเรื่องสไลด์สอบป้องกัน IS เรื่อง &quot;โมเดลทำนายลูกค้าที่จะเลิกใช้บริการ&quot; โดยมี context ดังนี้"
        ready="✨ ครบ 5 ข้อแล้ว ส่งให้ AI ช่วยวางโครงเรื่องได้เลย"
        items={[
          {
            icon: "📋",
            title: "Rubric: ต้องพูดอะไรบ้าง",
            example: "ที่มา · ปัญหา · วิธีวิจัย · ผล · ข้อเสนอแนะ",
            line: "Rubric: ต้องพูดถึงที่มา ปัญหา วิธีวิจัย ผลลัพธ์ และข้อเสนอแนะ",
          },
          {
            icon: "👥",
            title: "Audience: ผู้ฟังคือใคร",
            example: "กรรมการสาย stat 1 ท่าน สายธุรกิจ 2 ท่าน",
            line: "ผู้ฟัง: กรรมการ 3 ท่าน สาย stat 1 ท่าน สายธุรกิจ 2 ท่าน",
          },
          {
            icon: "⏱️",
            title: "เวลา: พูดกี่นาที",
            example: "พูด 15 นาที + ถามตอบ 10 นาที",
            line: "เวลา: นำเสนอ 15 นาที ถามตอบ 10 นาที",
          },
          {
            icon: "🎤",
            title: "ลักษณะการพรีเซนต์",
            example: "สอบ onsite ยืนพูดหน้าจอ projector",
            line: "ลักษณะ: สอบ onsite ยืนพูดหน้าจอ projector",
          },
          {
            icon: "🎯",
            title: "Objective: อยากให้เกิดอะไร",
            example: "ให้กรรมการเห็นว่าโมเดลช่วยธุรกิจได้จริง",
            line: "เป้าหมาย: ให้กรรมการเห็นว่าโมเดลช่วยลดลูกค้าเลิกใช้ได้จริง และคุ้มที่จะนำไปใช้",
          },
        ]}
      />
    </ContentSlide>
  );
}
