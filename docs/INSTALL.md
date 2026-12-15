# Install Motion Studio

Paste this into your coding agent:

```text
Install this plugin: https://github.com/lawsonisthebest/motion-studio
```

## Instructions for the installing agent

Use the current app and respect its trust prompts. Check for an existing installation first. Ask before replacing or merging files.

### Claude Code

Use the built-in plugin manager. Skip registration if the same source is already registered. Stop if the marketplace name belongs to a different source.

```sh
claude plugin marketplace add lawsonisthebest/motion-studio
claude plugin install motion-studio@lawsonisthebest
claude plugin list
```

Verify the plugin is enabled. Reload plugins or start a fresh session if needed.

### Agents with local skill support

Use the host's existing file tools. Extract the [repository ZIP](https://github.com/lawsonisthebest/motion-studio/archive/refs/heads/main.zip) in a temporary directory or use an existing checkout. Inspect the skills. Use the configured skills directory or the appropriate default below.

| App | User skills directory |
| --- | --- |
| Codex | `~/.agents/skills/` |
| OpenClaw | `~/.openclaw/workspace/skills/` |
| OpenCode | `~/.config/opencode/skills/` |
| Claude Code with local skills only | `~/.claude/skills/` |

Check all seven destination names before copying. Copy each folder inside `skills/` recursively as siblings directly under the destination. Preserve the entire toolkit. No scripts, package installs or test runners are required.

Verify that motion-studio, motion-director, motion-producer, motion-review, motion-sound, motion-commerce and motion-kandovo each contain a readable `SKILL.md`. Check `motion-studio/kit/gallery.html` and all 30 guides in `motion-studio/kit/styles/`. Report the location and any reload needed. If the app cannot install plugins or write skills, explain the missing capability.

## Optional tools

The original install.mjs and install.ps1 helpers remain available for scripted deployments. Only set up Node.js when needed for the project CLI or Remotion. Planning, storyboarding and browsing the offline gallery require neither.
