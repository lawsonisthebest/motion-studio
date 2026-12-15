# Publish the repository

This package is prepared as a GitHub-ready source tree, but not yet hosted. The repository owner should choose visibility and license. No private reference video, credentials, or user uploads are included. Review source and rights before publishing.

To publish with authenticated GitHub CLI, open a terminal in the extracted `motion-studio` directory:

```sh
gh auth login
git init -b main
git add .
git commit -m "Release Motion Studio 3.0"
gh repo create motion-studio --public --source=. --remote=origin --push
```

If the repository already exists, do not create it again; use the intended remote after verifying it, or choose a distinct name. Git may ask you to configure your commit identity first. Alternatively create an empty repository at https://github.com/new, then follow its instructions for pushing an existing repository. Public does not automatically mean open-source: add a license only after the owner selects one. Once published, copy the actual repo URL from GitHub and give it to your agent along with the install prompt in README.md.
