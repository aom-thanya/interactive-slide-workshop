import { Compare, ContentSlide, MockBars, MockSlide } from "../design";

const CRAMMED = [
  "ข้อมูลลูกค้า 120,000 แถว 45 ตัวแปร ปี 2565–2567",
  "ทำ EDA จัดการ missing value และ outlier",
  "แบ่ง train / test = 80 / 20 แก้ข้อมูลไม่สมดุลด้วย SMOTE",
  "เทียบ 5 โมเดล: Logistic, RF, XGBoost, LightGBM, MLP",
  "จูน hyperparameter ด้วย grid search 5-fold CV",
  "XGBoost ได้ Recall 0.82 สูงสุด",
  "ทำ dashboard ด้วย Power BI ให้ทีม CRM",
];

/** Trap 2 in detail: the whole pipeline on one slide vs one message per slide. */
export function TrapLoadSlide() {
  return (
    <ContentSlide kicker="กับดักที่ 2 · Cognitive Load" title="ข้อมูลมากเกินไป" lead="ใส่ทุกขั้นตอนในหน้าเดียว คนฟังไม่รู้ว่าต้องดูตรงไหน">
      <Compare
        bad={{
          slide: (
            <MockSlide title="สรุปผลการดำเนินงานทั้งหมด">
              <div className="ds-mock-tiny">
                <ul>
                  {CRAMMED.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </MockSlide>
          ),
          notes: ["ทุกขั้นตอนอัดในหน้าเดียว อ่านไม่ทันฟัง", "ผลที่สำคัญจมอยู่บรรทัดที่ 6"],
        }}
        good={{
          slide: (
            <MockSlide title="หาลูกค้าที่จะเลิกใช้ได้มากขึ้น 2 เท่า">
              <MockBars
                max={10}
                axis="ลูกค้าที่หาเจอ (จาก 10 คนที่จะเลิกใช้)"
                bars={[
                  { label: "วิธีเดิม", value: 4, text: "4 คน", tone: "grey" },
                  { label: "โมเดล", value: 8, text: "8 คน", tone: "accent" },
                ]}
              />
            </MockSlide>
          ),
          notes: ["1 สไลด์ = 1 เรื่อง", "ขั้นตอนทำโมเดลแยกไปหน้าอื่น หรือภาคผนวก"],
        }}
      />
    </ContentSlide>
  );
}
