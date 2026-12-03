# Contributing

Thanks for your interest in improving Nova. Contributions of bug fixes, documentation, accessibility improvements, and features are welcome.

## Before you start

- Check existing issues and pull requests to avoid duplicating work.
- For a substantial change, open an issue first to discuss the approach.
- Keep pull requests focused and include a clear description of the user-facing change.

## Development setup

1. Fork and clone the repository.
2. Install the supported Node.js version and dependencies with `npm ci`.
3. Start the app with `npm run dev`.

## Before opening a pull request

Run the checks relevant to your change:

```bash
npm run lint
npx vitest run
npm run build
```

Describe what changed, why it changed, and how you checked it. Include screenshots for changes to the interface when useful. Do not include real personal resume data in screenshots, fixtures, or commits.

By submitting a contribution, you agree that it may be distributed under the project's [MIT License](LICENSE). You retain copyright to your contribution.
