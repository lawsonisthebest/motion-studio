# Install and update

1. Obtain the repository URL from GitHub. Clone it, or extract the downloadable repository archive.
2. In the root, run `npm test` (Node 18+; no dependencies for the core tests).
3. Run `node install.mjs codex`, `openclaw`, `opencode`, or `claude` according to your agent. Use one name, not all. `--dry-run` checks the destination without copying. `--dest` allows a custom skill root. Existing folders require `--force` to merge.
4. Restart the agent. Ask it to list installed skills or request `motion-studio` directly. A client may require its own skill discovery workflow.
5. For an update, pull the repository, review changes and repeat installation with explicit `--force` if appropriate. Back up your custom changes first.

The installer copies local files only. It does not install npm packages, execute downloaded scripts, edit agent configuration, or upload anything. Run `npm install` inside a newly scaffolded Remotion project to get rendering dependencies. Exact discovery locations vary by client. See the official documentation:
- https://github.com/openai/skills/tree/main/skills/.system/skill-installer
- https://docs.openclaw.ai/tools/skills
- https://opencode.ai/docs/skills/
- https://docs.anthropic.com/en/docs/claude-code/skills

To remove, delete the seven installed `motion-*` skill folders only after checking they do not contain your custom work. This does not delete your created video projects.
