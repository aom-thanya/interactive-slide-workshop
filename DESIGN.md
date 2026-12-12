# Design System — Beyond Slides

Every slide follows the look of slide 1 (BEYOND SLIDES), **no matter what the
source slide in the PDF looks like**. The PDF is only for content: its colors,
fonts and layout are not copied.

Preview all templates: `npm run dev`, then open http://localhost:5173/?styleguide

## Principles

1. **White canvas, charcoal ink.** Background is always white. Text is `--c-ink` (#3f3f3f).
2. **One idea per slide.** If a slide needs more than ~3 blocks, split it.
3. **Accents are rare.** Teal = key word / answer / "the good way".
   Orange = hover, attention, kicker. Red (`bad`) only in do/don't comparisons.
4. **Show, then tell.** Content appears step by step, and answers stay hidden
   until the teacher clicks (`Reveal`).
5. **Everything clickable reacts** (hover lift, wiggle, spring).

## Tokens (`src/design/tokens.css`)

| Group | Token | Use |
|---|---|---|
| Color | `--c-ink` `--c-ink-soft` `--c-ink-muted` | text: main / secondary / caption |
| | `--c-teal` `--c-teal-soft` | key words, answers, step tiles |
| | `--c-accent` `--c-accent-soft` | kicker, hover, progress |
| | `--c-surface` `--c-line` | card and frame background / border |
| Font | `--f-display` League Spartan | English UPPERCASE section titles only |
| | `--f-text` Prompt | Thai + all other text |
| Size | `--t-display` 176 · `--t-h1` 96 · `--t-h2` 72 · `--t-h3` 48 · `--t-lead` 40 · `--t-body` 34 · `--t-small` 28 · `--t-caption` 22 | px on the 1920×1080 stage |
| Space | `--s-1`…`--s-8` (8 → 128) · `--pad-x` 140 · `--pad-y` 110 | |
| Shape | `--r-md` 24 cards · `--r-pill` buttons | |

Motion presets live in `src/design/motion.ts`: `fadeUp`, `popIn`, `stagger()`,
`spring`, `hoverLift`.

## Templates: which one to use for a PDF page

| PDF page looks like… | Use |
|---|---|
| Big title + 🙏 + arrow (BEYOND SLIDES, STORY BEFORE SLIDES, CLAUDE SKILL, REFERENCE) | `SectionSlide` |
| One big question / sentence | `StatementSlide` |
| A question for the class to answer ("ลองนึกถึง Presentation…") | `ContentSlide align="center"` + `IdeaBoard` |
| Title + several points / columns (3 กับดัก, Audience–Key Message–Evidence) | `ContentSlide` + `Grid` + `Card` (+ `Reveal` for the answers) |
| Comparison (Text vs Image, Overload vs Reduced) | `ContentSlide` + `Grid cols={2}` + `Card` / `Figure`, tone `bad` vs `teal` |
| Steps / framework (SCQA, Pyramid) | `ContentSlide` + `Grid` + `Tile` |
| Picture + explanation (Squid Game, Design critique) | `ContentSlide` + `Grid cols="1fr 1.3fr"` + `Figure` + `List` |
| Picture with a source link | `ContentSlide` + `Figure source="…"` |
| Website screenshots (Behance, Dribbble, tools) | `LinkCard`s that open the real site |
| Cartoon / diagram in the PDF | a flat 2D vector in `src/design/illustrations/` |
| Profile / intro (HELLO!) | `ContentSlide` + `Grid cols={2}` + `Figure` + `List` |

## Components (`import { … } from "../design"`)

- `SectionSlide` `title` (EN caps) · `subtitle` · `emoji` · `onNext`
- `ContentSlide` `kicker` · `title` · `lead` · `align` · `displayTitle` (big English title like HELLO!) · children
- `StatementSlide` children
- `Grid` `cols` (number or CSS template) · `gap` · `align`
- `Card` `title` · `media` (picture above the title) · `tone` (default / teal / accent / bad / solid) · `onClick` · `active`
- `Tile` big letter or number · `tone`
- `Reveal` hides an answer until clicked · `label`
- `Figure` `src` · `caption` · `source` · `height` · `fit` · `shape="circle"` (profile photo) · `focus` (which part stays in view when cropped, e.g. `"31% 45%"`) · `zoom` (enlarge and centre the focus point). With no `src`, or a missing file, it shows a placeholder.
- `List` `items`, revealed line by line
- `Mark` inline highlight · `tone`
- `Emoji` emoji that waves or bounces on hover/click · `play`
- `LinkChip` rounded link with an icon (`src/design/icons.tsx`)
- `IdeaBoard` `id` · class answer board: type + Enter adds a sticky note, click a note to remove it; saved in the browser per `id`
- `ActionButton` pill button with a text label ("ส่งสาร ✉️")
- `Display` very large display-font text ("THIS IS YOUR ผู้รับสาร")
- `LinkCard` card that opens a website (references, tools)
- `StepList` list revealed one item per click (SCQA example); `onStep` reports the newest item index, to sync a picture
- `Pyramid` stacked levels; click a level to highlight its question
- `ChatMock` chat window whose messages appear one by one. `manual` shows a "ถัดไป →" button that reveals one message per click (the bot types first); `compact` uses smaller messages. A `\n` in `text` becomes a line break.
- `ContextBuilder` cards (`items=[{icon,title,example,line}]`) beside a prompt box: clicking a card adds its `line` to the prompt; when all are picked the `ready` note shows (slide 21).
- `Journey` stops along a track (`steps=[{tag,title,text,media}]`), revealed one per click; past stops teal, current orange, future faded. Use for a story or process told step by step. `layout="focus"` shows one big stage (current picture + text) with a compact track, for use beside other content (slide 14).
- `PromptTip` a tip card: `num`, `title`, `media`, then `bad` (❌ vague prompt) and `good` (✅ clear prompt). Two per slide in `Grid cols={2}`.
- `Compare` ❌ bad → ✅ good, side by side (`bad`/`good` = `{ slide, notes }`); the good side starts covered so the class guesses first.
- `MockSlide` + `MockBars` a tiny 16:9 slide (title, body, footnote) and simple bar chart for examples inside `Compare`. Bars without `label` look like an unlabeled "bad" chart.
- `PopOnClick` wrap anything; clicks make words float up; optional `sound` plays an audio file (put it in `public/audio/`)
- `VideoEmbed` an online video (TikTok, YouTube embed URL) in a rounded frame; `height` sets size, `ratio` = width/height (9/16 default for TikTok). Needs internet while presenting.
- `Hint` small muted helper line ("ลองกดดูสิ 👆")
- `PillButton` arrow button
- `SourceLink` underlined "ที่มา:" link

## Illustrations (`src/design/illustrations/`)

Pictures are cute flat 2D vectors drawn as SVG in React, not pasted images, so
they match the theme and can move.

- Colors: theme colors (`--c-teal`, `--c-accent`, `--c-ink`) plus the
  illustration palette `--il-*` in tokens.css (skin, hair, blush, shades).
- Style: round heads, dot eyes, pink blush, simple shapes, no outlines.
- Always alive: a gentle idle motion (bob, blink), and a reaction when clicked.
- `Character`: the deck's cartoon person (used by the two below).
- `TalkingPeople`: two characters chatting; click one to make them speak.
- `CommModel`: sender → message → channel → receiver with feedback; "ส่งสาร" animates it.
- `LoadHead`: `mode="overload"` (things pouring in) or `"calm"` (one idea drop).
- `Elephant`: flaps its ear and swings its trunk.
- `TrapScene`: `kind="curse" | "load" | "misread"`, small scenes for the 3 traps (click to hop).
- `StoryScene`: `kind="audience" | "message" | "evidence"`, small scenes for the 3 questions before making slides (click to hop).
- `ScqaScene`: `kind="situation" | "complication" | "question" | "answer"`, a 4-panel mini story with the same person (300×260, click to hop).
- `GameStoryScene`: `step={0..3}`, one person living a story beat by beat (debt → prize/danger → risk → bitter win), synced to a `StepList` via `onStep`, or one per stop as `Journey` media.
- `AnswerFirstScene`: `step={0..2}`, drama hides the answer → committee waits → IS opens with the answer (slide 16, `Journey` media).
- `PyramidScene`: `level={null|0|1|2}`, a picture per Pyramid level (answer ✓ / "เพราะ..." reasons / evidence), synced with `Pyramid onSelect`.
- `CritiqueScene`: a sparkly magnifying glass reviews a slide while a checklist (ลำดับ / สี / ตัวอักษร) ticks itself (slide 18).
- `PromptTipScene`: `kind="context" | "attach" | "steps" | "rules" | "symptom" | "specific"`, pictures for `PromptTip` (480×200).
- `RehearsalScene`: `step={0..3}`, persona card → send slide + script → confused questions → add/cut slides (slide 26, `Journey` media). `PersonaAvatar` is a 120px round face for a persona card (slide 27).
- `DualCoding`: word vs picture → brain → memory cloud; click the dog to bark.

Real photos (memes, posters, screenshots) go in `public/images/` and use `Figure`.
Never redraw someone else's poster or character as a vector.

SVG gotcha: motion's `animate` with x / y overwrites an element's `transform`
attribute. Put the position on an outer `<g transform>` and the animation on an inner `<motion.g>`.

## Rules for slide files (`src/slides/NN-Name.tsx`)

- Build slides only from the components above. Write no raw hex colors, font
  sizes or font families in a slide. If something is missing, add a component
  or token to `src/design/` first, then use it.
- Images go in `public/images/` and are referenced as `/images/name.png`.
- Thai text is never split letter by letter (vowel and tone marks break).
- Register every slide in `src/slides/index.ts`.
