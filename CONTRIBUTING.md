# Contributing

Thanks for your interest in improving Nova. Contributions of bug fixes, documentation, accessibility improvements, and features are welcome.

## Before you start

- Check existing issues and pull requests to avoid duplicating work.
- For a substantial change, open an issue first to discuss the approach.
- Keep pull requests focused and include a clear description of the user-facing change.

## Development setup

1. Fork and clone the repository.
2. Install pnpm `11.9.0` and the supported Node.js version.
3. Install dependencies with `pnpm install --frozen-lockfile`.
4. Start the app with `pnpm dev`.

## Before opening a pull request

Run the checks relevant to your change:

```bash
pnpm lint
pnpm exec vitest run
pnpm build
```

Describe what changed, why it changed, and how you checked it. Include screenshots for changes to the interface when useful. Do not include real personal resume data in screenshots, fixtures, or commits.

By submitting a contribution, you agree that it may be distributed under the project's [MIT License](LICENSE). You retain copyright to your contribution.
