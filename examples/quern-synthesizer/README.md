# Example: Quern

A made-up maker of one synthesizer, taken through the first five UWG steps by one agent (Claude Opus 5.5) with the Impeccable skill, up to an approved sample website. The company, the product, the prices and the owner are invented, and so are the approvals. The competitors it looked at are real.

**[Open the website](https://smlee.github.io/ultimate-website-generator/)**. Play it with the mouse, a finger or the computer keys. The shop charges nothing and sends nothing.

It chose between three brand kits: [A](https://smlee.github.io/ultimate-website-generator/brand-kits/brand-kit-a.html), [B](https://smlee.github.io/ultimate-website-generator/brand-kits/brand-kit-b.html) and [C](https://smlee.github.io/ultimate-website-generator/brand-kits/brand-kit-c.html). [BRAND-KIT](uwg-docs/BRAND-KIT.md) records the choice.

| Step | What UWG wrote |
|---|---|
| 1. Discovery | [BUSINESS-BRIEF](uwg-docs/BUSINESS-BRIEF.md), [TYPE-PROFILE](uwg-docs/TYPE-PROFILE.md), [SOURCE-DATA](uwg-docs/SOURCE-DATA.json), [PRODUCT](PRODUCT.md), and the start of [PROJECT-RULES](uwg-docs/PROJECT-RULES.md) |
| 2. Visitors and structure | [EXPERIENCE-CONTRACT](uwg-docs/EXPERIENCE-CONTRACT.md) §0 to §3, [REQUIREMENTS](uwg-docs/REQUIREMENTS.md) |
| 3. Copy | EXPERIENCE-CONTRACT §4 and §5 |
| 4. Brand kits | The three kits above |
| 5. Website | [Five pages](uwg-docs/comps), and EXPERIENCE-CONTRACT §6 |

## How the pictures were made

With code. No image generator, no stock photos and no 3D program. The instrument is described as math, and a small program bounces light off it in the browser until the picture is clean.

[![A round pink enamel dish with a dark plate and a flower of sand, drawn by the snippet](render/snippet.webp)](https://smlee.github.io/ultimate-website-generator/snippet.html)

[snippet.html](render/snippet.html) is the idea in one short file with no libraries. [Watch it draw](https://smlee.github.io/ultimate-website-generator/snippet.html), or save it and change the `shape` and `paint` lines. It needs a browser with WebGL2 and works best with a graphics card.

The code for the real pictures is in [render](render). From that folder, with Chrome's full path in `UWG_CHROME`:

`node jobs.mjs rhubarb out 256 > jobs.json && node render.mjs jobs.json`

The moving sand is not a picture. [site.js](uwg-docs/comps/site.js) draws it as you play.

The screenshots, the review pages and the raw competitor measurements are left out to keep the download small.
