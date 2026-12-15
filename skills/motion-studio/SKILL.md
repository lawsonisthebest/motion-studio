---
name: motion-studio
description: Create, plan, animate, render, review and revise videos for any creator, including short-form, explainers, music visuals, title sequences, 2D/3D motion, documentaries, product videos and social content. Choose a suitable style from 30 presets; no default niche.
---
# Motion Studio

A creator-first video and animation toolkit, not a website, trading, or marketing platform. Ads are only one use case. Select layouts and formats according to the creator’s story. Avoid imposing panels, charts, brand text or a progress bar on every video. For silent visual loops, captions can be empty. Use creator-supplied media and custom scenes instead of repeating preset illustrations. The user's explicit brief and supplied assets override defaults. Do not spend money, install paid services, publish content or alter existing projects without authorization. This skill has no remote server or credentials.

## Route the task
- **Choose a style:** open `kit/gallery.html` or read `kit/styles.json`; select one primary style. Blend at most one supporting style intentionally. For Kandovo use `kandovo-v4` and inspect the creator’s supplied approved reference, if available. For a different product choose by audience, message and assets, not by defaulting to fintech.
- **Plan / write / storyboard:** read `kit/workflows/creative.md`. Create a brief and scene timeline using `kit/templates/brief.json` and the scene manifest structure in `kit/templates/project.json`.
- **Build / render:** read `kit/workflows/production.md`, inspect target repository first; use the original project's design system if available. For a new project, run the CLI `node kit/cli.mjs init <new-folder> --style <id>` (resolve this path from this skill directory). The starter contains React/Remotion, a deterministic SVG engine, all style compositions and reusable visual modules. No need to run paid image/video services.
- **Review / fix:** read `kit/workflows/review.md`, sample frames, listen to audio, compare approved reference, record actionable changes with timestamps. Preserve approved style and fix only the failing layers unless asked to redesign.
- **Sound / assets:** read `kit/workflows/audio-assets.md`. Original procedural SFX are included. Use only licensed or user-provided source assets. Do not claim audio analysis when you could not hear or transcribe it.

## Production contract
1. Identify intended output: implementation, rendered video, critique, storyboard, script, or prompt. Work directly when authorized and tools exist; do not produce a prompt instead of implementation unless requested.
2. Gather brand assets, voiceover, verified claims, platform, aspect ratio and desired duration. Default 1080×1920 at 60fps; derive the duration from audio and verify. Never invent word timestamps; mark provisional beats until aligned.
3. Choose style and create a scene manifest. One main concept per beat; one focal composition; short sentence-case captions unless style calls for intentional typography. Leave platform safe zones. Don't duplicate narration and interface labels.
4. Implement deterministic frame-based motion. Use varied visual compositions, native project components, measured typography, sensible easing and audio synchronization. Avoid random values tied to wall time, excessive effects, repetitive cards, AI slop, unlicensed assets and fake proof.
5. Validate timing and assets: `node kit/cli.mjs validate path/to/project.json`; resolve all reported errors. Render and inspect representative frames and full export if possible. Clearly state what wasn't checked. Never claim an unrendered storyboard is a finished video.
6. For financial, health and other high-stakes ads, verify the product's actual features and claims. Label simulated performance visibly; no promised profits, fake customer outcomes or fabricated testimonials. Keep necessary disclosure legible. Match automation status and market availability to reality.

## Available helpers
`node kit/cli.mjs list`, `show <id>`, `init <folder> --style <id>`, `validate <project.json>`, `storyboard <project.json>`, `sfx <folder>`.
Use `kit/gallery.html` for offline animated style previews, not as finished commercials. The 3D starter uses projected, shaded polygon meshes (software projection); for imported product models, use an actual Three.js/Blender pipeline in the target project. See production guidance.
