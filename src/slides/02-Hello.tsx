import { motion } from "motion/react";
import {
  ContentSlide,
  Emoji,
  Figure,
  Grid,
  LinkChip,
  List,
  Mark,
  Reveal,
  fadeUp,
  stagger,
} from "../design";
import { GitHubIcon, LinkedInIcon, MediumIcon } from "../design/icons";

const PAST_ROLES = [
  "Product Owner at Livewell.co.th",
  "Product Manager at Central Pattana",
  "Associate Product Owner at Kaidee.com",
  "Software Engineer at Kaidee.com",
  "Software Engineer at Central Tech",
  "Frontend Developer at LQID360",
];

export function HelloSlide() {
  return (
    <ContentSlide
      displayTitle
      title={
        <>
          HELLO! <Emoji char="👋" label="โบกมือ" />
        </>
      }
    >
      <Grid cols="560px 1fr" gap="var(--s-7)" align="center">
        <Figure
          src="/images/profile.png"
          focus="31% 45%"
          zoom={1.3}
          alt="Aom Thanya"
          shape="circle"
          height={520}
          caption={<Mark tone="accent">Aom Thanya</Mark>}
        />

        <motion.div variants={stagger(0, 0.12)} style={{ display: "flex", flexDirection: "column", gap: "var(--s-5)" }}>
          <motion.p variants={fadeUp} style={{ margin: 0 }}>
            ตอนนี้เป็น <Mark>Product Owner</Mark> at Buddy Review
          </motion.p>

          <Reveal label="ทายสิ ก่อนหน้านี้พี่ทำอะไรมาบ้าง? 🤔">
            <List items={PAST_ROLES} />
          </Reveal>

          <motion.div variants={stagger(0, 0.08)} style={{ display: "flex", flexWrap: "wrap", gap: "var(--s-2)" }}>
            <LinkChip icon={<GitHubIcon />} href="https://github.com/aom-thanya">
              github.com/aom-thanya
            </LinkChip>
            <LinkChip icon={<MediumIcon />} href="https://aom-thanya.medium.com">
              aom-thanya.medium.com
            </LinkChip>
            <LinkChip icon={<LinkedInIcon />}>Thanya Khampoosa</LinkChip>
          </motion.div>
        </motion.div>
      </Grid>
    </ContentSlide>
  );
}
