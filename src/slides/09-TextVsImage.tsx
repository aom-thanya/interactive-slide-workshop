import { Card, ContentSlide, Elephant, Grid, Reveal } from "../design";

export function TextVsImageSlide() {
  return (
    <ContentSlide kicker="Example A" title="Text vs. Image" lead="อ่านแล้วนึกออกไหมว่าคือตัวอะไร? แล้วถ้าเห็นรูปล่ะ?">
      <Grid cols={2}>
        <Card title="Text-based">
          สัตว์สี่ขาขนาดใหญ่ มีผิวหนังสีเทา มีหูขนาดใหญ่ มีจมูกยาวเรียกว่างวง และมีงาสีขาวยื่นออกมาจากปาก
        </Card>
        <Card title="Visual-based">
          <Reveal label="กดดูรูป 👀">
            <Elephant height={300} />
          </Reveal>
        </Card>
      </Grid>
    </ContentSlide>
  );
}
