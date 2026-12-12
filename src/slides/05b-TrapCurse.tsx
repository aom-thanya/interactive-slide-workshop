import { Compare, ContentSlide, MockSlide } from "../design";

/** Trap 1 in detail: model metrics in data jargon vs the same result in business words. */
export function TrapCurseSlide() {
  return (
    <ContentSlide kicker="กับดักที่ 1 · Curse of Knowledge" title="คิดว่าคนอื่นรู้เหมือนเรา" lead="กรรมการอาจไม่ใช่สาย data ศัพท์ที่เราคุ้น เขาอาจไม่เคยได้ยิน">
      <Compare
        bad={{
          slide: (
            <MockSlide title="ผลการทดลองโมเดล">
              <ul>
                <li>XGBoost + SMOTE</li>
                <li>AUC = 0.89, Recall = 0.82</li>
              </ul>
            </MockSlide>
          ),
          notes: ["ศัพท์ data ล้วน กรรมการสายธุรกิจงง", "0.82 ดีแค่ไหน? ช่วยธุรกิจยังไง?"],
        }}
        good={{
          slide: (
            <MockSlide title="เจอลูกค้าที่จะเลิกใช้ 8 ใน 10 คน" footnote="*Recall = สัดส่วนลูกค้าที่จะเลิกใช้ ที่โมเดลหาเจอ">
              <div className="ds-mock-big">4 → 8 คน</div>
              <div>วิธีเดิมหาเจอ 4 คน โมเดลหาเจอ 8 คน</div>
            </MockSlide>
          ),
          notes: ["แปลผลโมเดลเป็นผลต่อธุรกิจ มีตัวเทียบ", "ศัพท์ที่จำเป็น อธิบายสั้น ๆ"],
        }}
      />
    </ContentSlide>
  );
}
