<p align="center"><img src="docs/previews/hero.jpg" alt="Motion Studio — Make anything move" width="100%" /></p>

# Motion Studio 3.0

**A video-first creative toolkit for AI coding agents.** Make animated stories, creator intros, explainers, music visuals, gaming teasers, documentary titles, product films and short-form videos in your own style. No default industry, mandatory charts, or single layout.

![Version](https://img.shields.io/badge/version-3.0.0-6081ff) ![Node](https://img.shields.io/badge/Node.js-18%2B-339933) ![Presets](https://img.shields.io/badge/style_presets-30-8167d7) ![Formats](https://img.shields.io/badge/formats-9%3A16%20%7C%201%3A1%20%7C%2016%3A9-394966)

[Quick start](#install) · [Style catalog](#style-catalog) · [Video examples](#video-examples) · [How it works](#workflow) · [Testing](#testing)

## Install

Requires Git and Node.js 18+ (Node 20/22 recommended). No API key is required for the core tools. The package uses portable Agent Skills, not a marketplace runtime or an MCP server.

### Ask your AI to install it

Copy this repository's actual GitHub URL from your browser and paste it into Codex, OpenClaw, OpenCode, or Claude Code along with:

> Clone this repository. Read AGENTS.md and README.md, inspect install.mjs, and install Motion Studio for the coding agent I am currently using. Run npm test, verify the seven skills are installed, and tell me how to start a video project. Do not overwrite an existing installation without permission. Do not purchase anything or install optional paid services.

### Manual installation

Clone the repository using its actual URL, enter the checkout, then run the matching command:

```sh
node install.mjs codex
# or
node install.mjs openclaw
node install.mjs opencode
node install.mjs claude
```

Choose **one** agent. The installer copies seven self-contained skill folders, including the main toolkit. Start a fresh agent session and say `Use motion-studio to create an animated video.` Use `--dest <path>` for a custom workspace, `--dry-run` to inspect the destination, and `--force` only when you want to merge updates into existing skill folders.

| Agent | Default skill root |
| --- | --- |
| Codex | `~/.agents/skills/` |
| OpenClaw | `~/.openclaw/workspace/skills/` |
| OpenCode | `~/.config/opencode/skills/` |
| Claude Code | `~/.claude/skills/` |

Custom workspaces and product versions may use different locations. If your agent does not discover the skills, consult its documentation and use `--dest`. Codex also offers a skill installer; the repository skill path is `skills/motion-studio`, but install all seven directories for the complete toolkit. See [agent setup](docs/INSTALL.md).

## Style catalog

Open [`skills/motion-studio/kit/gallery.html`](skills/motion-studio/kit/gallery.html) locally for animated previews, filtering, palette inspection, copied creative briefs and JSON exports. Each preset includes visual rules, typography and motion direction, and a distinct demo motif. Pick a style to match the story; customize the scene design freely.

<img src="docs/previews/gallery-screenshot.png" alt="Interactive gallery screenshot with searchable style cards and a live preview" width="100%" />

<img src="docs/previews/catalog-1.jpg" alt="Style previews 1–10" width="100%" />
<img src="docs/previews/catalog-2.jpg" alt="Style previews 11–20" width="100%" />
<img src="docs/previews/catalog-3.jpg" alt="Style previews 21–30" width="100%" />

<details><summary>All 30 style IDs and suggested uses</summary>

| Preset | Family | Direction |
|---|---|---|
| [`kandovo-v4`](skills/motion-studio/kit/styles/kandovo-v4.md) | Fintech | Approved premium dark fintech: faint grid, soft blue glow, rounded realistic panels, generous negative space. |
| [`clean-2d`](skills/motion-studio/kit/styles/clean-2d.md) | Illustration | Flat vector diagrams, expressive geometric icons, clean editorial spacing. |
| [`mono-line`](skills/motion-studio/kit/styles/mono-line.md) | Illustration | High-contrast monochrome line art and bold typography. |
| [`cinematic-3d`](skills/motion-studio/kit/styles/cinematic-3d.md) | 3D | Dark studio lighting, dimensional product forms, premium materials. |
| [`clay-3d`](skills/motion-studio/kit/styles/clay-3d.md) | 3D | Soft pastel materials, rounded forms, diffuse lighting. |
| [`luxury-editorial`](skills/motion-studio/kit/styles/luxury-editorial.md) | Brand | Warm black, elegant serif headlines, muted gold and macro product framing. |
| [`product-studio`](skills/motion-studio/kit/styles/product-studio.md) | Commerce | Neutral studio backdrop, warm shadows, hero product and one benefit. |
| [`ugc-social`](skills/motion-studio/kit/styles/ugc-social.md) | Commerce | Phone-first authentic creator framing, captions, simple proof and demo. |
| [`kinetic-type`](skills/motion-studio/kit/styles/kinetic-type.md) | Social | Typography is the visual; bold hierarchy, black with punchy lime. |
| [`tech-glass`](skills/motion-studio/kit/styles/tech-glass.md) | Fintech | Layered translucent panels, restrained cyan, subtle reflections. |
| [`data-editorial`](skills/motion-studio/kit/styles/data-editorial.md) | Education | Editorial charts, precise annotation, honest data storytelling. |
| [`whiteboard`](skills/motion-studio/kit/styles/whiteboard.md) | Education | Warm paper, hand-drawn feeling, marker strokes and sparse diagrams. |
| [`retro-terminal`](skills/motion-studio/kit/styles/retro-terminal.md) | Tech | Monospace typography, restrained terminal graphics, scan texture. |
| [`comic-pop`](skills/motion-studio/kit/styles/comic-pop.md) | Social | Bold graphic panels, halftone texture, playful primary color accents. |
| [`nature-calm`](skills/motion-studio/kit/styles/nature-calm.md) | Brand | Organic shapes, botanical green, soft ambient gradients and breathing room. |
| [`sport-energy`](skills/motion-studio/kit/styles/sport-energy.md) | Social | Athletic editorial graphics, bold diagonal cuts, high contrast. |
| [`isometric`](skills/motion-studio/kit/styles/isometric.md) | Tech | Isometric blocks and connected systems, clear technical diagrams. |
| [`paper-cut`](skills/motion-studio/kit/styles/paper-cut.md) | Illustration | Layered cut-paper silhouettes, textured warm palette and soft offset shadows. |
| [`film-noir`](skills/motion-studio/kit/styles/film-noir.md) | Cinematic | Hard monochrome lighting, architectural silhouettes, cinematic framing. |
| [`neon-arcade`](skills/motion-studio/kit/styles/neon-arcade.md) | Gaming | Electric magenta, pixel geometry, arcade-inspired motion. |
| [`bauhaus`](skills/motion-studio/kit/styles/bauhaus.md) | Illustration | Primary geometric shapes, asymmetric modernist poster composition. |
| [`anime-speed`](skills/motion-studio/kit/styles/anime-speed.md) | Illustration | Graphic speed lines, decisive silhouettes and punchy graphic cuts. |
| [`documentary`](skills/motion-studio/kit/styles/documentary.md) | Cinematic | Grounded cinematic title cards, restrained overlays and real footage. |
| [`lofi-collage`](skills/motion-studio/kit/styles/lofi-collage.md) | Craft | Layered editorial cutouts, muted paper colors and uneven edges. |
| [`pixel-world`](skills/motion-studio/kit/styles/pixel-world.md) | Gaming | Crisp pixel blocks and nostalgic game environments. |
| [`liquid-abstract`](skills/motion-studio/kit/styles/liquid-abstract.md) | Abstract | Fluid abstract shapes, soft gradient color and spacious layouts. |
| [`architectural`](skills/motion-studio/kit/styles/architectural.md) | Education | Architectural line work, measured diagrams and precise grids. |
| [`cosmic`](skills/motion-studio/kit/styles/cosmic.md) | Cinematic | Orbital bodies, dark space, subtle depth and celestial lighting. |
| [`editorial-magazine`](skills/motion-studio/kit/styles/editorial-magazine.md) | Brand | Typographic editorial grids, strong red accents and contrasting crop frames. |
| [`music-visualizer`](skills/motion-studio/kit/styles/music-visualizer.md) | Music | Waveforms and responsive graphic rhythm; use measured audio amplitudes when available. |

</details>

## Video examples

These are **actual rendered silent motion studies** from the included SVG engine, not mockups or claims about final commercial quality. MP4s are lightweight 12fps previews; the editable manifests target 30fps and can be rendered at full resolution with Remotion. The 3D studies use projected polygons rather than photorealistic models.

| Video | Editable source | Preview |
|---|---|---|
| Creator intro | [JSON](examples/creator-intro.json) | [MP4](docs/previews/creator-intro.mp4) |
| Science explainer | [JSON](examples/science-explainer.json) | [MP4](docs/previews/science-explainer.mp4) |
| Gaming teaser | [JSON](examples/game-teaser.json) | [MP4](docs/previews/game-teaser.mp4) |
| Art process | [JSON](examples/art-process.json) | [MP4](docs/previews/art-process.mp4) |
| Ambient animation | [JSON](examples/ambient-loop.json) | [MP4](docs/previews/ambient-loop.mp4) |
| Dimensional product film | [JSON](examples/product-reveal.json) | [MP4](docs/previews/product-reveal.mp4) |
| Premium UI | [JSON](examples/premium-ui.json) | [MP4](docs/previews/premium-ui.mp4) |
| Documentary opener | [JSON](examples/documentary-opener.json) | [MP4](docs/previews/documentary-opener.mp4) |

<img src="docs/previews/creator-intro.gif" width="25%" alt="Animated creator intro preview" /> <img src="docs/previews/game-teaser.gif" width="25%" alt="Animated game teaser preview" /> <img src="docs/previews/ambient-loop.gif" width="25%" alt="Abstract ambient animation preview" />

## Workflow

1. **Direct:** identify audience, concept, assets, delivery format, and references; choose a style intentionally.
2. **Storyboard:** map story beats, voiceover, scene compositions, sound and timing. Do not invent transcript timestamps.
3. **Animate:** use Remotion for frame-based motion, original assets and 2D/3D composition. Each scene may specify its own style, visual, layout and caption. Portrait, square and landscape are supported. Branding, progress indicators, and captions are optional.
4. **Review:** inspect frames, pacing, typography, contrast, sound mix and final export. Use the actual reference project if available rather than recreating it from generic tokens.
5. **Deliver:** video plus editable project; report any unresolved tests or missing assets.

### Skills

| Skill | Use |
|---|---|
| `motion-studio` | General workflow, creative direction, toolkit |
| `motion-director` | Concepts, narrative, scripts, storyboards |
| `motion-producer` | Remotion implementation and rendering |
| `motion-review` | Critique, QA, revisions, continuity |
| `motion-sound` | Voiceover, timing, sound effects |
| `motion-commerce` | Optional product and commerce videos |
| `motion-kandovo` | Optional premium dark UI style for Kandovo |

### Create a real project

From the repository root:

```sh
node skills/motion-studio/kit/cli.mjs list
node skills/motion-studio/kit/cli.mjs show cosmic
node skills/motion-studio/kit/cli.mjs init ./my-video --style cosmic
node skills/motion-studio/kit/cli.mjs validate ./my-video/project.json
node skills/motion-studio/kit/cli.mjs storyboard ./my-video/project.json
cd my-video
npm install
npm run dev
npm run still
npm run render
```

To try an example, copy its JSON over `my-video/project.json` before running Remotion. The project includes eight original procedural sound effects. Place your licensed images, video, voiceover, and SFX in `public/` and reference relative paths. Set the duration and scenes to match actual audio; the toolkit does not transcribe narration. See [manifest documentation](docs/PROJECTS.md).

### Prompt examples

- `Use Motion Studio to make a 15-second animated opening for my cooking channel. Pick a warm illustrated style and use a different composition for every beat.`
- `Make a widescreen science explainer with clean vector diagrams. Use my narration and keep captions optional.`
- `Create a cinematic 3D concept reveal. Use my supplied model if available and choose appropriate lighting and camera moves.`
- `Make a silent black-and-white animated loop with no text or logo.`
- `Review this video against my reference. Preserve the approved palette, spacing and animation language; fix clipping and pacing.`

## Testing

```sh
npm test
```

The core suite has 40 automated tests, including 540 style/frame/format combinations, deterministic SVG output, escaping, manifest examples, invalid timelines, unsafe paths, installers, scaffold creation and WAV signatures. Additional preview checks generated 90 actual stills and eight 9-second MP4s. The gallery was opened via injected local HTML in Chromium and tested for search, selection and reset. See [test report](docs/TESTING.md).

GitHub Actions is configured for Windows, macOS and Linux core tests and a Remotion render smoke test. **The hosted CI and full Remotion export have not yet run.** The bundled MP4 examples are rendered via the standalone SVG engine with CairoSVG and FFmpeg. The starter is not a full animation editor, modeler, automatic AI video generator or speech-to-text service. More advanced 3D or audio-reactive work requires a suitable renderer/audio-analysis pipeline. Check Remotion's licensing for your use.

## Repository layout

```text
skills/                 Portable agent skills and toolkit
examples/               Eight editable video manifests
docs/previews/          PNG, JPEG, GIF and MP4 previews
docs/                   Install, project, testing and publishing guides
install.mjs             Cross-platform local installer
install.ps1             Windows alternative
tests/                  Core regression checks and preview scripts
.github/workflows/      CI configuration
```

Private creator media is intentionally excluded. Bring your own licensed assets and references. The Kandovo preset is an optional approximation of an approved visual style, not the original brand footage or project source. No paid API or telemetry is built in. This project is independent of the supported agent and video-rendering vendors. See [publishing notes](docs/PUBLISH.md) for how to create the public repository.
