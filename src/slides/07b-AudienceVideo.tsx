import { ContentSlide, VideoEmbed } from "../design";

const TIKTOK =
  "https://www.tiktok.com/player/v1/7648256004395699463?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1";

/** TikTok clip shown right after "This is your ผู้รับสาร". */
export function AudienceVideoSlide() {
  return (
    <ContentSlide kicker="This is your ผู้รับสาร" title="พูดคำตามอารมณ์">
      <div style={{ display: "flex", justifyContent: "center" }}>
        <VideoEmbed
          src={TIKTOK}
          title="พูดคำตามอารมณ์ #buffalogags"
          height={600}
          caption="คลิปจาก TikTok #buffalogags · กด 🔊 ในคลิปเพื่อเปิดเสียง"
        />
      </div>
    </ContentSlide>
  );
}
