# Ultimate Website Generator (UWG)

A skill for AI coding agents that takes a website from the first question to launch in eight steps. At each step the agent writes down what was decided, a script checks it, and you approve it before the next step starts.

The main idea is order. The agent learns what the site is for, then who visits it, then writes the words, then shows you brand kits, then your whole website as a sample you can click through. It writes no production code until you have approved the website and its design system.

[![A made-up synthesizer shop: someone plays the instrument in the browser, the sand on it forms patterns, and the whole site changes color](examples/quern-synthesizer/demo.webp)](https://smlee.github.io/ultimate-website-generator/)

**[Play it yourself](https://smlee.github.io/ultimate-website-generator/)** or **[watch the video with sound](https://smlee.github.io/ultimate-website-generator/quern.mp4)** (22 seconds). Quern is a made-up synthesizer maker. UWG and the Impeccable skill took it through the first five steps, up to an approved sample website. Its pictures are made with code, with no image generator: [here is a short snippet that shows how](examples/quern-synthesizer/render/snippet.html). [See how it was made.](examples/quern-synthesizer/README.md)

## Who it suits

- You are building or rebuilding a site for a company, a software product, a local business, an online store, a publication, a nonprofit or yourself. So far it has only been used on a local service and a personal site.
- You can answer questions about what the site is for and want a say in how it looks.
- You can spend time on it. A full run is long, uses many tokens, and stops for your approval seven times.

It is too much for a single landing page by tonight, a web app (it builds the site for your software, not the software), or a small change to a site you already like.

## Install

`npx skills add smlee/ultimate-website-generator`

You need:

- **Node 22.20 or newer.** UWG has no npm packages to install.
- **Google Chrome or Chromium**, for the screenshots, the page measurements and some of the tests. If it is somewhere unusual, set `UWG_CHROME` to its full path. Without a browser, UWG says so and tells you what to install.
- **The Impeccable skill**, which UWG relies on for visual craft. It is a separate project by another author: [pbakaus/impeccable](https://github.com/pbakaus/impeccable), under the Apache 2.0 license. Run the command below in your project, then reload your AI tool.

`npx impeccable install`

UWG works without Impeccable. `uwg status` and every design brief then say it is missing, and the agent designs from UWG's own playbooks. Expect plainer design.

## Your first run

Open your AI tool in an empty folder, or in the folder of the site you are rebuilding, and say something like this:

`Use the ultimate-website-generator skill to build a website for my business. I tune pianos in people's homes. Start at step 1 and ask me what you need to know.`

What happens next:

1. The agent asks what the site is for, who should design and who should code, then reads what your competitors do. It writes its notes in a folder named `uwg-docs/` and asks you to confirm them.
2. It works out what your visitors want and worry about and which pages you need. You confirm.
3. It writes the real words for the site. You confirm.
4. It shows you two or three **brand kits**. A brand kit is the logo, colors, type, buttons and motion your website will be made from, on one page, with a small preview of a page. They appear together in `uwg-docs/review-brand-kits.html`. Say what you like, what you don't, and what to take from another one. Mixing is fine.
5. It builds **your website** from the kit you chose: every main page, with working links and menus. The main action, such as buying, booking or signing up, works on screen and sends nothing. Open it, click around, and say what is confusing, hard to use or missing. If the kit turns out to be the problem, it can still change: it is final only when you approve the website.

You talk to the agent the whole time. It runs the `uwg` script for you, and everything it decides is in `uwg-docs/` for you to read.

## The eight steps

| Step | You get |
|---|---|
| 1. Discovery | A brief: what winning means, who to turn away, prices, proof, missing photos |
| 2. Visitors and structure | What visitors want and fear, the pages, and what each page must do |
| 3. Copy | The real words, before any design |
| 4. Brand kits | Two or three brand kits to choose from and change |
| 5. Website | A complete sample of your website, made with your brand kit, on desktop and phone |
| 6. Design system | Colors, type, spacing, components and motion, on one page |
| 7. Build | The site, with forms, search data, analytics and security headers |
| 8. Launch | Final polish, proof that it works, and a record of the release |

You approve every step except 7, which only has to pass its checks. If you change your mind, say so: the agent can go back to an earlier step without losing the rest.

Ask for `--auto` mode if you would rather review once, at the end. Steps 1 to 7 still have to pass their checks.

## Commands

You don't have to learn these. The agent runs them for you. To run one yourself, use `node .agents/skills/ultimate-website-generator/scripts/uwg` in place of `uwg` (the folder can differ by AI tool), and the path of your website's folder in place of `<project>`.

| Command | What it does |
|---|---|
| `uwg start <project>` | Starts at step 1. Add `--auto` to review once at the end. |
| `uwg status <project>` | Shows the current step and what is missing. |
| `uwg check <project>` | Checks the current step's work. |
| `uwg approve <project> --note "<what you said>"` | Records your approval. |
| `uwg advance <project>` | Moves to the next step, if the checks pass and you approved. |
| `uwg reopen <project> --step <n> --reason "<why>"` | Goes back to an earlier step. |
| `uwg capture <project> <page.html> ...` | Takes the screenshots and makes the review page. |
| `uwg lint <project>` | Checks the pages for filler phrases, missing facts and design faults. |
| `uwg brief <project> --task <task.md>` | Writes the instructions for another agent or model. |

Run `uwg` on its own to list every option.

## How you review a design

`uwg capture` takes a desktop and a phone screenshot of each design and puts them side by side on one HTML page, with a label that says what you are looking at, a link that opens it in a new tab, and the questions to answer. The page opens in any browser and needs no server. Look at it, then tell the agent in plain words what you think.

If you prefer to click on a design and leave comments, the agent can open the same page in [Lavish](https://github.com/kunchenguid/lavish-axi). It is optional, and it may block the fonts and scripts of live pages, so open those directly in your browser.

## Choosing which AI designs and codes

At Step 1 the agent asks who designs, who writes code, who reviews, and who only makes pictures. Your answer is saved in `uwg-docs/PROJECT-RULES.md` in your own words, and every brief repeats it. UWG has no favorite. Use one model for everything, or several.

## Studio mode

Studio mode runs the design steps as a small studio instead of one agent.

- **With one model:** the agent starts two or more copies of it, each with a clean memory and its own folder. They design alone, review each other, and fix what the review found.
- **With several models:** the same rounds, with a different model in each seat. UWG needs only a command that takes a brief file and writes its answer to a file.

At the brand kit and website steps you choose the winner. During the build, the agents keep going until they agree on one site. The rules are in [reference/studio-mode.md](reference/studio-mode.md). To use it, say "run this in studio mode" and name the models you have. It costs several times more than one agent.

## Known limits

UWG guides an agent. It does not guarantee a good site, and its checks can miss things.

- **Most kinds of site are untested.** The guides are written for stores, software products, restaurants, publications and nonprofits too, but no such site has been taken through all the steps yet. Expect to correct the agent more often there.
- **"No code before design" is a rule, not a lock.** The agent is told to wait, and the build step fails without your approvals, but nothing stops it from writing code early. If it does, tell it to stop.
- **It cannot judge taste.** The checks catch missing parts, banned words, broken links and similar faults. You decide whether it looks right.
- **Screenshots can be old.** The agent is told to take new ones before showing you a design, but nothing checks it. If two captures of the same step run at once, the last one wins the review page.
- **Some hosting rules cannot be read.** For `noindex` headers in `.htaccess` or in `vercel.json` routes, and for a key left in a page under `uwg-docs/`, you get a warning, not a failure.
- **A root redirect built from a variable** is not followed. The default home page could then be declared hidden from search. UWG prints that declaration, so read it.
- **The JavaScript size limit** comes from a note in the design system. If the note names several sizes, the largest counts.
- **Error pages** in folders named with a three-letter language code are treated as normal pages.
- **A web worker** that fetches the site's own full address during capture gets the live site, not the new build.

## What has not been tested

- Real builds made with Astro, Vite, Nuxt, SvelteKit, WordPress or Shopify, and the Next.js Pages Router. Next.js App Router and plain HTML have been.
- Windows and macOS. All development and testing happened on Linux.

## Tests

`node --test tests/*.test.js`

The tests need Node 22.20 or newer and Chrome or Chromium. They take a few minutes. They use only the files in this folder.

## License

[MIT](LICENSE), by Sangmin Lee. What changed in each version is in the [changelog](CHANGELOG.md).
