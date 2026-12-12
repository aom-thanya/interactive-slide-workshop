import { ContentSlide, IdeaBoard, Mark } from "../design";

export function BadPresentationSlide() {
  return (
    <ContentSlide
      align="center"
      title={
        <>
          ลองนึกถึง Presentation ที่เคยฟัง
          <br />
          แล้ว<Mark tone="accent">ไม่อยากฟังต่อ</Mark> / <Mark tone="accent">ไม่รู้ว่าเค้าเล่าเพื่ออะไร</Mark>
          <br />
          อะไรทำให้คุณรู้สึกแบบนั้น?
        </>
      }
    >
      <IdeaBoard id="bad-presentation" />
    </ContentSlide>
  );
}
