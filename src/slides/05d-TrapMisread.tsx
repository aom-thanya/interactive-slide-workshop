import { Compare, ContentSlide, MockBars, MockSlide } from "../design";

/** Trap 3 in detail: an unlabeled feature-importance chart vs an insight headline + labeled chart. */
export function TrapMisreadSlide() {
  return (
    <ContentSlide kicker="กับดักที่ 3 · Misinterpretation" title="ผู้ฟังตีความผิด" lead="ไม่บอก insight คนฟังจะเดาเอง และอาจเดาผิด">
      <Compare
        bad={{
          slide: (
            <MockSlide title="Feature Importance">
              <MockBars
                max={0.45}
                bars={[
                  { value: 0.42, tone: "teal" },
                  { value: 0.25, tone: "accent" },
                  { value: 0.18, tone: "yellow" },
                  { value: 0.1, tone: "bad" },
                ]}
              />
            </MockSlide>
          ),
          notes: ["ไม่รู้ว่าแต่ละแท่งคือตัวแปรอะไร", "ไม่บอกว่าเราอยากให้เห็นอะไร"],
        }}
        good={{
          slide: (
            <MockSlide title="โทรร้องเรียนบ่อย = เสี่ยงเลิกใช้ที่สุด">
              <MockBars
                max={0.45}
                axis="ผลต่อการเลิกใช้บริการ (feature importance)"
                bars={[
                  { label: "โทรร้องเรียนบ่อย", value: 0.42, text: "0.42", tone: "accent" },
                  { label: "ค่าบริการสูง", value: 0.25, text: "0.25", tone: "grey" },
                  { label: "สัญญาใกล้หมด", value: 0.18, text: "0.18", tone: "grey" },
                ]}
              />
            </MockSlide>
          ),
          notes: ["หัวข้อ = insight ที่อยากให้จำ", "มีชื่อตัวแปร ค่า และสีเน้นจุดเดียว"],
        }}
      />
    </ContentSlide>
  );
}
