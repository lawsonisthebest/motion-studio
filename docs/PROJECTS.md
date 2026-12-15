# Project manifests

Use `examples/*.json` as editable starting points. Copy a manifest into a scaffolded project as `project.json`. The root fields are `brand` (empty hides label), `style`, `width`, `height`, `fps`, `duration`, `audio`, `audioVolume`, `showProgress` (optional), and `scenes`. Scenes cover the timeline in seconds without gaps or overlaps. `caption` may be an empty string for silent visuals.

Scene fields: `start`, `end`, `caption`, `visual` (`auto` or a motif ID), optional `style` override, `layout` (`auto`, `stacked`, `visual-first`, `compact`, `split`, `editorial`), `detail`, `metric`, `label`, `steps` (three short strings), `left`, `right`, `word1`, `word2`, `disclosure`, `sfx`, `sfxVolume`. Visuals include all 30 style motifs plus `title`, `quote`, `compare`, `steps` and `cta`. Use `media` and `mediaType` (`image` or `video`) to replace the central motif with creator media in Remotion. Paths are relative to `public/`; voiceover and SFX use the same convention. Embedded media support is implemented but not yet export-tested.

Three format layouts: portrait 1080×1920, square 1080×1080, widescreen 1920×1080. For other aspect ratios the viewBox may letterbox; recompose for unusual deliveries. `auto` selects a layout based on visual and orientation. Do not force all scenes into the demo layout—write custom React/Remotion compositions for narrative needs. Inspect caption and media placement in the actual final output.

Use actual audio duration and phrase timestamps, not estimated ones, and validate the manifest before rendering. The built-in audio-wave demo is synthetic motion; for audio-reactive results measure waveform/amplitude from licensed audio and map it to frames.
