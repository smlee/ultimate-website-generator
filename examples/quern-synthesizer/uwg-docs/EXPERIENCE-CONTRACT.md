# Experience Contract: Quern

## 0. Choice Motivation & Pre-Action Feelings
- **Nearest Substitute & Why It Fails:** The software synth already on the laptop. It makes more sounds for less money, but it lives on the same screen as work. "Computers are my day-job, largely dominate my existing hobbies" (research/voices.md). The second substitute, a menu-driven hardware synth, fails another way: "struggled to engage with it". Quern has no screen, and the sand gives an answer to every touch.
- **Inner Emotional Landscape:** Weeknight, desk cleared, twenty minutes. "I used to make things. I keep buying gear and not playing it." The private guilt is the last box still on the shelf "gathering dust on my desk". The longing is to lose half an hour to something that isn't a screen. The identity at stake: someone who plays, not someone who shops. These are hypotheses built on a few public voices, labeled as such.
- **Stakes & Co-Judges:** $690 and the look on a partner's face when the parcel comes. They need to see a thing worth leaving out on the table.
- **Ranked Pre-Action Feelings:**
  1. Delight, "wait, do that again" · answers: will I actually play it? · proven by: the instrument in the page · killed by: a video where a toy should be
  2. Mastery in a minute · answers: menus beat me last time · proven by: six labeled knobs that all do something at once · killed by: jargon and a spec wall
  3. Want, for the object · answers: is it worth leaving out? · proven by: large pictures from several sides, enamel colors · killed by: a flat diagram
  4. Safe to try · answers: what if it gathers dust? · proven by: sixty-day return that the maker pays for · killed by: terms hidden until checkout
- **Quality Prototype:** This group trusts the object before the words: 12 of 15 maker sites put it large on the first screen, 13 of 15 use a contemporary sans. Quality cues are legible controls, real material and light, and hearing it. A page without the object up front reads as software. Neutral grounds are the habit (14 of 15) but nothing suggests buyers need them: instruments themselves come in strong color.
- **Feeling → Experience Qualities:** Delight: vivid, immediate, physical, no waiting. Mastery: few words, big labels, one thing at a time. Want: warm light, soft shadow, saturated enamel, weight. Safe: plain sentences and the price said once, early.
- **Emotional Investment Opening:** The first screen is the instrument, already moving. The visitor touches it before any claim. Relief comes first: no screen, no menus.
- **Category Look to Avoid (Final Filter Only):** Black gear pages with a cut-out photo, and the gray technical catalog.

## 1. Route Topology & Persuasion vs. Reference Split
- **Routes & Migration Map:** index.html, instrument.html, patches.html, buy.html, about.html. New site, so no redirects.
- **Always-Visible Decision Facts:** Price, enamels, free U.S. shipping, sixty-day return, what it isn't for
- **Progressive Disclosure Reference Material:** Specifications in full on instrument.html, patch settings on patches.html, questions open on about.html

## 2. Conversion Mechanics & Behavioral Hypotheses
- **Hard Backfire Bans (From 6-Dimension Profile):** No countdowns, stock warnings, pop-ups, sale layers, quotes or counters. No autoplaying sound.
1. **Observed Barrier:** People expect a video and don't realize the picture is playable
   - **Proposed Intervention:** It moves by itself on load, letters are printed on the keys, and one button turns the sound on
   - **Expected Behavior & Tracked Event:** First key or step pressed within ten seconds; event `played` with no personal data
   - **Removal Criterion:** Fewer than one in five visitors touch it
   - **Direct Path Preserved:** Buy is in the header with the price
2. **Observed Barrier:** Fear that it gathers dust
   - **Proposed Intervention:** The return terms sit beside the buy button
   - **Expected Behavior & Tracked Event:** Order started; event `order_started`
   - **Removal Criterion:** No difference in orders started
   - **Direct Path Preserved:** Buy button works without reading them

## 3. Conversion-Action Blueprint
- **Primary Action Engine:** Checkout-First. On Home the first action is playing, the second is buying.
- **Hero & Action Framing:** Headline, one line, the instrument, one button for sound, price beside Buy
- **Interactive Helper Decision:** The instrument is the product demonstration, not a helper. No calculator: price is one number plus two options.
- **After-Hours, Desktop & Attribution Spec:** No phone. No analytics on the example. No personal data leaves the page.

## 4. Brand Narrative, Voice & Real Copy
- **3-Beat Narrative Spine:** Play it -> see why it makes a shape -> take one home, or send it back
- **Hero Copy (Real Words):** "The synth with sand in it." / "Play a note. The sand jumps into a shape." / button "Turn the sound on" (becomes "Mute"). Pressing any key also starts the sound
- **Section-by-Section Copy Spine:**
  - *Home, pitch:* "Low notes draw petals. High notes draw lace." / "The plate is the speaker. Where it shakes, sand leaves. Where it's still, sand stays." / slider "Pitch"
  - *Home, knobs:* "Six knobs. That was the manual." Shape: "Round to sharp." Tone: "Dark to bright." Length: "A tap or a long ring." Grit: "Clean to crumbly." Echo: "How much comes back." Speed: "Of the sixteen steps."
  - *Home, patches:* "Eight sounds, eight figures.", each with its own Play button
  - *Home, enamels:* "Pick an enamel. The site will match." Rhubarb, Fennel, Beet / "$690, shipped free in the United States. Sixty days to send it back, and we pay for the return." / "Choose mine"
  - *Instrument:* H1 "One plate, nine grams of sand, no screen." / "Good for" and "Not for" / all specifications / "A table is enough."
  - *Patches:* H1 "Eight places to start." each patch: one sentence, its figure, "Play" and "Open on the instrument" / "Three things to try"
  - *Buy:* H1 "One Quern, please." / enamel, sleeve, country, total / details / "Place my order" / last screen "That would be a Quern." "This is a made-up shop. Nothing was charged or sent, and your details are already gone."
  - *About:* H1 "Why put sand in a synth?" / "Because sound already has a shape. You just can't see it." / questions with answers
- **Editor's Cut Notes:** Removed: history of vibrating plates, any talk of warmth or analog character, engine details. Specifications moved off Home.

## 5. Bilingual / Register Rules
- **Factual Parity Scope:** Single-language site, American English
- **Intentional Audience Adaptations:** Second person, contractions, no jargon where a plain word exists: "Tone" and not "cutoff", "Grit" and not "drive". Musical terms only where players expect them: steps, voices, MIDI.

## 6. Visual Direction, Comp Approval & Media Lock
- **Demographic & Cultural Taste Target:** Adults 28 to 50 with a desk job who like sound and well-made things. Benchmarks: Moog, Make Noise, Arturia, enamel cookware, kitchen radios, record sleeves. Heavy round display type, plain sans for text
- **Divergent Concepts Compared (Desktop `1440×820` + Mobile `390×720`):** Enamel (the site wears the instrument's enamel), Still (pale blue room, one red object), Loud (mustard poster type), each captured at 1440 and 390 in uwg-docs/brand-kits
- **Approved Direction, Comps & Visual Font Specimen:** Enamel. Desktop and mobile (`390×720`) reviewed for every page: uwg-docs/comps/index, instrument, patches, buy and about, as .html, .desktop.png and .phone.png. Font specimen: the type block of uwg-docs/brand-kits/brand-kit-a.html
- **Visual System Lock:** Drenched; `--radius-world` 2.4rem; Dela Gothic One and Familjen Grotesk. Home runs playable instrument, full-width sand with a pitch slider, close picture with the six knobs, eight figures, three enamel fields: no two neighbors share a layout. Every page carries moving sand
- **Media Asset Manifest:** No documentary photography, because the company is made up. Instrument pictures rendered from tools/render in Rhubarb, Fennel and Beet; sand drawn live by site.js; logo and icons drawn in tools/build.mjs
