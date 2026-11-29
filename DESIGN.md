---
name: Koffeinkartellet
description: A warm, private coffee app where every coffee is a soft white card led by its bag, and the crew's scores sit side by side in each person's colour.
colors:
  oat-ground: "#f4efe8"
  oat-deep: "#ebe3d7"
  card-white: "#ffffff"
  oat-tint: "#f6f1ea"
  espresso-ink: "#2b2520"
  roast-grey: "#6b6058"
  husk-grey: "#706459"
  oat-rule: "#e6ddd0"
  oat-rule-soft: "#f0e9df"
  press-orange: "#d1411a"
  press-orange-deep: "#b5370f"
  press-orange-tint: "#fde9e1"
  selection-peach: "#fbd5c6"
  toast-action-peach: "#ffb8a0"
  buy-green: "#23663f"
  buy-green-tint: "#e7f2ea"
  maybe-amber: "#8a5a00"
  split-amber: "#7a5000"
  amber-tint: "#fff1cf"
  slip-cream: "#fff3d1"
  slip-line: "#e2b54d"
  slip-ink: "#5a4300"
  member-moss: "#2e6b52"
  member-cobalt: "#3f5fc4"
  member-plum: "#8a3f80"
  member-rust: "#a24a14"
  member-teal: "#1f6f7a"
  member-olive: "#6b5a12"
typography:
  display:
    fontFamily: "Nunito, ui-rounded, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(38px, 7vw, 62px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  score-hero:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  verdict:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  score:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  score-md:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "tnum"
  score-sm:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  section:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 900
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  name:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  name-sm:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 900
    lineHeight: 1.2
  body:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  body-sm:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.45
  label:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 800
    lineHeight: 1.35
  caption:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 800
    lineHeight: 1.3
  micro:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.3
  data-code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "15px"
    fontWeight: 700
rounded:
  hairline: "1px"
  meter: "4px"
  track: "5px"
  focus: "8px"
  key: "10px"
  tag: "12px"
  control: "14px"
  pill: "16px"
  tile: "18px"
  row: "20px"
  card: "22px"
  word: "24px"
  sheet: "26px"
  full: "999px"
spacing:
  hair: "4px"
  tight: "6px"
  close: "8px"
  gap: "10px"
  stack: "12px"
  inset: "14px"
  gutter: "16px"
  break: "22px"
  section: "28px"
components:
  button-primary:
    backgroundColor: "{colors.press-orange}"
    textColor: "{colors.card-white}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.press-orange-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.oat-rule-soft}"
    textColor: "{colors.husk-grey}"
  button-ink:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-line:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-quiet:
    textColor: "{colors.roast-grey}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "42px"
  button-want-on:
    backgroundColor: "{colors.press-orange-tint}"
    textColor: "{colors.press-orange-deep}"
    rounded: "{rounded.control}"
  scan-pill:
    backgroundColor: "{colors.press-orange}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.row}"
    padding: "0 18px"
    height: "54px"
  icon-button:
    backgroundColor: "{colors.oat-tint}"
    textColor: "{colors.roast-grey}"
    rounded: "{rounded.full}"
    size: "42px"
  chip:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.roast-grey}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "38px"
  chip-selected:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.card-white}"
  input:
    backgroundColor: "{colors.oat-tint}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.control}"
    padding: "12px 15px"
    height: "50px"
  input-focus:
    backgroundColor: "{colors.card-white}"
  card:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.card}"
    padding: "16px"
  tab-bar:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.sheet}"
    padding: "6px"
  tab-active:
    backgroundColor: "{colors.oat-tint}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.tile}"
  rail-item-active:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.pill}"
  score-pill:
    typography: "{typography.score}"
    rounded: "{rounded.pill}"
    padding: "9px 12px 10px"
  tag-split:
    backgroundColor: "{colors.amber-tint}"
    textColor: "{colors.split-amber}"
    typography: "{typography.caption}"
    rounded: "{rounded.tag}"
    height: "24px"
  tag-top:
    backgroundColor: "{colors.press-orange-tint}"
    textColor: "{colors.press-orange-deep}"
    rounded: "{rounded.tag}"
    height: "24px"
  tag-agree:
    backgroundColor: "{colors.buy-green-tint}"
    textColor: "{colors.buy-green}"
    rounded: "{rounded.tag}"
    height: "24px"
  tag-want:
    backgroundColor: "{colors.oat-tint}"
    textColor: "{colors.roast-grey}"
    rounded: "{rounded.tag}"
    height: "24px"
  verdict-buy:
    backgroundColor: "{colors.buy-green-tint}"
    textColor: "{colors.buy-green}"
    typography: "{typography.verdict}"
    rounded: "{rounded.word}"
    padding: "12px 26px 14px"
  verdict-maybe:
    backgroundColor: "{colors.amber-tint}"
    textColor: "{colors.maybe-amber}"
    rounded: "{rounded.word}"
  verdict-skip:
    backgroundColor: "{colors.oat-tint}"
    textColor: "{colors.roast-grey}"
    rounded: "{rounded.word}"
  slip:
    backgroundColor: "{colors.slip-cream}"
    textColor: "{colors.slip-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
  toast:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.tile}"
    padding: "12px 14px 12px 18px"
  sheet:
    backgroundColor: "{colors.oat-ground}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.sheet}"
---

# Design System: Koffeinkartellet

## Overview

**Creative North Star: "The Crew's Kitchen Counter"**

A warm, friendly consumer app on an oat-coloured ground. Every coffee is a soft white card that leads with its bag photo (or, with no photo, a roast-tinted tile with a cup), and the crew's scores sit side by side underneath as rounded pills, each tinted in its member's colour. One rounded humanist sans, Nunito, carries everything from the wordmark to the score numerals; hierarchy comes from weight (500 to 900) and size, never from a second face, tracked capitals, or decoration.

The app is phone-first and calm. On a phone the content lives in a single column with a floating white tab bar whose centre is an orange Scan pill. At 960px the tab bar disappears and a left rail sits directly on the ground, its active item a white pill. At 1100px the home cards put the score pills beside the coffee instead of below it. Overlays are oat-coloured sheets that slide up from the bottom on phones and float as centred panels from 768px.

Colour is mostly oat, white, and espresso ink. One orange marks the things you can press; green, amber and grey speak only in the buy verdict and its tags; member colours appear only as each person's own mark (avatar disc, dot, pill tint, meter fill, palate dot). Depth is a single soft, warm lift under every card. Motion is short and soft: entries decelerate with a long ease-out, and only press feedback has a slight spring.

**Key Characteristics:**
- Oat ground (#f4efe8), white cards at 22px radius with one warm lift shadow.
- Nunito 500–900 for every role; scores are weight 900 tabular numerals.
- Orange appears on what you can press, plus the top-cup marks and the cup brand mark.
- Each member's score is a pill tinted 11% toward their colour; scores always sit side by side.
- One fixed 5–10 scale for every meter and palate dot.
- Bag photo leads every coffee card and the coffee page.

## Colors

A warm neutral world (oat, white, espresso) with one action orange and a small verdict set of green and amber.

### Primary
- **Press Orange** (#d1411a): the action colour. Primary buttons, the Scan pill in the tab bar and the "Scan a bag" rail button, the score-slider thumb, the spinner arc, the input caret, and the app icon's ground. Also the top-cup badge on a thumbnail.
- **Press Orange Deep** (#b5370f): hover and pressed state of every orange surface, and the text colour for orange-on-light (links, link buttons, the "Top cup" tag, the "Want to try" button once on, the quiet delete action). It is the legible orange: use it, not Press Orange, whenever orange is text.
- **Press Orange Tint** (#fde9e1): the quiet orange field: the "Top cup" tag, the toggled-on want-to-try button, and the 2px inner ring around the "Your score" form.

### Secondary
- **Buy Green** (#23663f) on **Buy Green Tint** (#e7f2ea): the "Buy" verdict word and the "Agree" tag, nothing else.
- **Maybe Amber** (#8a5a00) and **Split Amber** (#7a5000) on **Amber Tint** (#fff1cf): the "Maybe" verdict word and the "Split" tag that marks a coffee the crew disagrees on (scores 1.5 or more apart).

### Tertiary
- **Member colours**: each member's own colour, passed through the legibility helper (darkened until it reads at 4.6:1 on white) before use. Members without a chosen colour get a stable pick from the crew palette (moss #2e6b52, cobalt #3f5fc4, plum #8a3f80, rust #a24a14, teal #1f6f7a, olive #6b5a12). A member colour is never used for chrome, only for that person's marks.
- **Roast tints**: the no-photo thumbnail is a 150° gradient between two browns chosen by roast level, from light (#a9784a to #7d4e29) to dark (#3a2312 to #1e1209). These are data colours, not UI colours.

### Neutral
- **Oat Ground** (#f4efe8): the page ground, overlay sheets, the PWA background and theme colour. The tinted-glass header of a sheet uses it at 94% with a 10px blur.
- **Oat Deep** (#ebe3d7): the segmented-control track and rail hover.
- **Card White** (#ffffff): every card, the tab bar, chips, the active rail pill, the focused input.
- **Oat Tint** (#f6f1ea): resting inputs, icon buttons, active tab, the crew-average tile, muted ("earlier") score pills, the "Want" tag and the "Skip" verdict.
- **Espresso Ink** (#2b2520): all primary text and numerals, the ink button, the selected chip, the toast, the focus outline. Overlay scrims are this colour at 42%.
- **Roast Grey** (#6b6058): secondary text (subtitles, notes, meta lines) and the default member tint when a colour is missing.
- **Husk Grey** (#706459): tertiary text (hints, placeholders, captions, inactive tabs, the empty-state cup).
- **Oat Rule** (#e6ddd0) and **Oat Rule Soft** (#f0e9df): dividers, chip and line-button strokes, empty meter and slider tracks, disabled buttons.
- **Selection Peach** (#fbd5c6): text selection. **Toast Action Peach** (#ffb8a0): the action word ("Undo") on the dark toast, where the deep orange would not read.
- **Slip Cream** (#fff3d1), **Slip Line** (#e2b54d), **Slip Ink** (#5a4300): the error slip, and only the error slip.

### Named Rules
**The Orange Means Press Rule.** Press Orange appears only on things you can press (primary buttons, Scan, the slider thumb, links), on the top-cup marks, and on the cup brand mark. It is never a heading colour, never a decorative fill, never an error colour. Its rarity is how the eye finds the next action.

**The Own Colour Rule.** A member colour tints only that member's marks: their pill at 11% toward white (`color-mix(in srgb, <member> 11%, #fff)`), their pill label at 70% toward ink, their per-person row on the coffee page and their column header at 9%, their meter fill, their dot. Every member colour passes through the legibility helper first.

**The Amber Slip Rule.** Errors are said in the amber slip (cream field, 1.5px amber inner line, dark amber text, alert icon), never in the action orange and never in red. Destructive actions use the ink button, not orange.

## Typography

**Display Font:** Nunito (variable 200–1000, self-hosted; falls back to ui-rounded, system-ui)
**Body Font:** Nunito
**Label/Mono Font:** the system monospace stack (ui-monospace, SFMono-Regular, Menlo), for invite codes only

**Character:** One rounded humanist sans does every job. Weight carries the hierarchy: 500 for reading, 600 for supporting lines, 800 for labels and buttons, 900 for names, headings and every score. Large sizes tighten slightly (−0.01em to −0.035em); nothing is tracked open, nothing is uppercase.

### Hierarchy
- **Display** (900, clamp(38px, 7vw, 62px), 1.02): the landing headline only, max 14ch.
- **Score Hero** (900, 56px, 1): the live numeral of "Your score" as you drag.
- **Verdict** (900, 40px, 1): the Buy / Maybe / Skip word on the scan result.
- **Headline** (900, 32px, 1.05): the screen title ("Hi, Ida") and stat-tile numerals, and the sign-in card title.
- **Score** (900, 36px, 1, tabular): the numeral inside a score pill, set in that member's colour (muted ink when it is an earlier score); 24px in the crew-average tile, 22px in per-person rows, 15px in a catalog chip.
- **Title** (900, 21px, 1.2): sheet titles and empty-state titles.
- **Section** (900, 19px): week headings on Home and section heads.
- **Name** (900, 18px / 17px in lists, 1.2): a coffee's name.
- **Body** (500, 16px, 1.5): running text, buttons at weight 800, inputs at 600.
- **Body Small** (600, 15px, 1.35–1.5): roaster and origin lines, notes under a pill, slip text. Long prose caps at 60–65ch.
- **Label** (800, 14–15px): form labels, filter chips, dt in fact grids.
- **Caption** (800, 13px): pill names, tags, the "×2" repeat count. **Micro** (800, 12px): tab labels and the average's caption.
- **Data Code** (700, 15px, system mono): invite codes, as a data face. It appears nowhere else.

### Named Rules
**The Tabular Score Rule.** Every score is Nunito 900 with tabular numerals and one decimal ("7.5"), so pills side by side line up digit for digit. An absent score is an en dash or "Not yet", never a zero.

**The One Face Rule.** Nunito is the only face in the interface. The system mono stack is allowed for machine strings (invite codes) and nothing else.

## Layout

Mobile-first single column inside a 760px max width, 16px side gutter (`--gut`). Screens open with a small header (wordmark left, crew avatars stacked in a white capsule right), then a 32px title and a supporting line. Content sits on the ground as a vertical stack of cards with 10–12px gaps; week headings sit 22px above their group. The sheet leaves 128px plus the safe area at the bottom so the floating tab bar never covers content.

The phone tab bar floats 10px from the edges and bottom (max 520px), white, 26px radius, with Home, Coffees, an orange Scan pill, Palate and You. Under 370px the Scan label hides and only the camera icon remains.

At 960px the layout becomes a two-column grid: a 250px sticky left rail on the ground (wordmark, nav items, orange "Scan a bag" button below them) and a main column up to 960px. Toasts and the install banner move to the bottom of the viewport. At 640px the score row on a home card indents to align with the text, past the 84px bag photo. At 1100px home cards become two columns: coffee on the left, score pills on the right.

Overlays: below 768px a sheet rises from the bottom with 26px top corners and a sticky blurred header; from 768px it is a centred floating panel with all corners rounded and 28px side padding. The landing page is a 1120px two-column grid from 900px (copy and points left, a live-looking stack of home cards right, max 500px).

## Elevation & Depth

Depth is one soft, warm, low shadow under white cards on the oat ground (a brown-tinted rgba(60,40,20,…), never neutral black). Cards are lifted at rest; hover deepens the same shadow slightly. Floating chrome (tab bar, install banner, toast, centred sheet) uses longer, softer drops. Nothing has borders for depth; strokes are inset 1.5px lines used only on line buttons, chips and the empty pill.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 1px 2px rgba(60,40,20,.05), 0 8px 22px -14px rgba(60,40,20,.22)`): every card, the crew capsule, the active rail item, search field, stat tiles, the selected segment.
- **Lift Hover** (`box-shadow: 0 1px 2px rgba(60,40,20,.06), 0 14px 30px -16px rgba(60,40,20,.32)`): pressable cards on hover.
- **Float** (`box-shadow: 0 2px 6px rgba(60,40,20,.06), 0 18px 40px -18px rgba(60,40,20,.4)`): the phone tab bar; the install banner uses a near-identical drop.
- **Panel** (`box-shadow: 0 30px 80px -24px rgba(43,37,32,.5)`): the centred overlay panel from 768px.
- **Toast** (`box-shadow: 0 12px 30px -10px rgba(0,0,0,.45)`): the dark toast.
- **Thumb** (`box-shadow: 0 2px 8px -2px rgba(60,40,20,.45)`): the score-slider thumb.
- **Cutout Ring** (`box-shadow: 0 0 0 3px #fff`): separates overlapping marks (stacked avatars at 2px, the top-cup badge, palate dots) from what sits under them.

### Named Rules
**The Warm Lift Rule.** One lift for all resting cards. Do not stack cards on cards or invent intermediate elevations; a surface inside a card is a tinted field (oat tint or a member tint), not another shadow.

## Shapes

Everything is soft and rounded, with radius rising with size: 22px for cards, 26px for sheets and the tab bar, 14px for controls (buttons, inputs, slips), 16px for score pills, 18px for tiles and the bag photo on the scan result, 12px for tags. Capsule elements (chips, icon buttons, the avatar capsule, tracks) are fully round at half their height. A thumbnail's radius is 26% of its size, so a bag photo is a rounded square at any scale. Avatars, the top-cup badge, member dots and palate dots are circles.

## Components

### Buttons
- **Shape:** gently rounded (14px), min height 48px, 0 20px padding, weight 800 16px, icon 20px with an 8px gap.
- **Primary:** Press Orange with white text; hover Press Orange Deep. Used for the one main action on a screen (Save, Add, Scan a bag, sign in).
- **Ink:** espresso fill, white text; hover black. Used for confirmed destructive actions ("Delete for everyone") and strong neutral actions.
- **Line:** white with a 1.5px inset oat rule; hover darkens the stroke to husk grey. Secondary actions.
- **Quiet:** no fill, roast-grey text, 42px tall; hover an oat-tint wash.
- **Want toggle (on):** orange tint field with deep-orange text and a filled heart.
- **Press:** every button scales to 0.97 on press with the spring (0.25s); colour changes take 0.15s.
- **Disabled:** oat-rule-soft field, husk-grey text, no shadow, no press scale.

### Scan Pill
The signature action. In the phone tab bar it is a 54px-tall orange capsule (20px radius) with a camera icon and "Scan"; on desktop it is a full-width 18px-radius orange button under the rail. It scales to 0.94 on press.

### Chips
- **Style:** white capsules, 38px tall, 15px weight 800, roast-grey text, 1.5px soft inset stroke; filter rows scroll horizontally with no scrollbar.
- **State:** selected chips turn espresso with white text and lose the stroke. Flavour tags in the form use the same chip.

### Cards / Containers
- **Corner Style:** 22px (20px for catalog rows, 26px for the sign-in card).
- **Background:** Card White on the oat ground.
- **Shadow Strategy:** Lift at rest, Lift Hover on pressable cards; see Elevation & Depth.
- **Internal Padding:** 14px on phones, 16px from 640px.
- **Press:** pressable cards scale to 0.985 with the spring.

### Inputs / Fields
- **Style:** oat-tint field, no visible stroke, 14px radius, 50px min height, 16px weight 600 text, husk-grey placeholder at 500.
- **Focus:** the field turns white with a 2px espresso inner ring. Labels sit above at 15px weight 800.
- **Error:** shown below the form in the amber slip, never by recolouring the field.
- **Score slider:** a 10px oat track with a 32px orange thumb in a 4px white ring. It starts unset (white thumb, "–.–" numeral) so no score is anchored by a default.

### Navigation
Phone: the floating white tab bar; items are icon over a 12px weight-800 label in husk grey, the current one in ink on an oat-tint 18px pill. Desktop: the rail on the ground, 16px weight-800 items in roast grey; hover is an oat-deep wash, current is a white pill with Lift.

### Score Pill (signature)
A member's score as a 16px-radius tile tinted 11% toward their colour: a caption row (member dot plus first name, 70% toward ink) over a 36px weight-900 numeral in the member's own colour, with "×2" when they scored it more than once. Pills always sit side by side in a grid, "You" first; an earlier score is muted onto oat tint with its date; a missing score is an empty pill with a 1.5px oat stroke and "Not yet". A freshly saved score pops in.

### Tags
24px capsules (12px radius), 13px weight 800, optional 14px icon: Split (amber), Top cup (orange tint, star), Agree (green), Want (oat tint).

### Meter and Palate Scale
Every meter and palate scale uses the same fixed 5–10 range. A meter is an 8px oat-rule-soft track filled in the member's colour; a palate row is a 10px track with white ticks and an 18px member-coloured dot ringed in white.

### Bag Colour
Every coffee has a colour of its own (`src/bag.js`). With a bag photo it is sampled from the photo (dominant colour of the centre of the frame, favouring saturated buckets, ignoring glare and deep shadow; cached per photo in localStorage). Without one it is a stable pick per roaster from ten bag-stock colours (kraft, sage, blush, butter, sky, terracotta, forest, plum, charcoal, chalk), so a roaster's coffees always match. Cards and coffee rows mix it 9% into white; drawn-bag tiles and the coffee page's drawn header mix it 26%.

### Thumbnail
The bag photo, cover-cropped, radius 26% of size (84px on home cards). With no photo, a drawn bag (see Illustration) on a tile tinted 26% toward the bag colour. The crew's top cup gets a 26px orange circle with a white star at the top-right corner, cut out of the card by a 3px white ring.

### Illustration
Drawn in code (`src/art.jsx`), one style: flat fills from the palette, one espresso line (2.4 in a 100-unit box), round joins, no gradients or texture.
- **Drawn bag:** a stand-up pouch, flat-bottom box bag or tin-tie bag, the shape picked per roaster; body in the bag colour, top band 22% darker, a paper label with the roaster's initials. Used wherever a coffee has no photo, at 84px on cards and 180px as the coffee page header.
- **Spot illustrations (160 × 120):** pour-over into a cup (empty Home), bag with a heart tag (empty want-to-try), phone over a bag with an orange scan line (Scan start), empty cup on a saucer (404 and generic empty states). Orange appears in them only as the heart and the scan line.

### Verdict
The scan result: a white card with the verdict word as a 40px weight-900 capsule (24px radius): Buy in green on green tint, Maybe in amber on amber tint, Skip in roast grey on oat tint with a 3px strike-through. Reasons follow as oat-tint rows with an icon and a right-aligned score.

### Error Slip
Cream field, 1.5px amber inner line, dark amber 15px weight 600 text, a 20px alert icon at top-left, 14px radius, role="alert".

### Toast
An espresso capsule (18px radius) centred above the tab bar, 15px weight 700 white text, with an optional peach action word.

## Do's and Don'ts

### Do:
- **Do** lead every coffee with its bag photo (84px rounded square on a home card, a 220px hero on the coffee page).
- **Do** put each member's score in their own tinted pill (`color-mix(in srgb, <member> 11%, #fff)`), side by side, after passing the colour through the legibility helper.
- **Do** keep orange (#d1411a / #b5370f / #fde9e1) for things you can press and the top-cup marks; use #b5370f whenever orange is text.
- **Do** use the 5–10 scale for every meter and palate dot, so a bar means the same thing on every screen.
- **Do** use the spring (`cubic-bezier(.34,1.4,.5,1)`) only for press feedback (scale on :active); entries (sheets, toasts, panels) use the long ease-out (`cubic-bezier(.16,1,.3,1)`).
- **Do** reserve the pop (scale .7 to 1.06 to 1, 0.5s, ease-out) for a just-saved score and the verdict word.
- **Do** say errors in the amber slip.
- **Do** honour reduced motion: entries, pops and skeleton shimmer stop, press transitions are removed.

### Don't:
- **Don't** use orange for headings, decoration, errors or a destructive action; destructive confirms use the ink button.
- **Don't** use a member colour for chrome or for someone else's marks.
- **Don't** add a second typeface, uppercase tracked captions, or small labels above headings; Nunito weight does the hierarchy.
- **Don't** put a shadowed card inside a card; inner surfaces are tinted fields.
- **Don't** apply the spring to entrances or layout movement.
- **Don't** show an absent score as 0; show "–" or "Not yet".
- **Don't** use the monospace stack for anything but machine codes.
