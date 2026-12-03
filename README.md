# Nova Resume Builder

Nova is a browser-based resume builder for creating and previewing resumes. It includes nine layouts, editable resume sections, and controls for color, font size, and spacing.

## Features

- Edit contact details, summary, experience, education, projects, skills, and custom sections.
- Reorder sections and control their visibility.
- Preview changes as you edit and choose from nine resume templates.
- Adjust the accent color, font size, and vertical spacing.
- Print or save a resume as PDF using your browser's print dialog.
- Export and import resume data as JSON.

## Built with

- [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for development and production builds
- [Tailwind CSS](https://tailwindcss.com/) and [DaisyUI](https://daisyui.com/) for styling
- [Zustand](https://zustand.docs.pmnd.rs/) for in-memory application state
- [Zod](https://zod.dev/) for validating imported resume files

## Privacy and data

Resume content is held in the browser while the app is open. Nova does not currently send resume content to a Nova server or save it automatically between sessions. Use **Save** to download a JSON backup and **Load** to restore one. PDF output is handled by your browser's print dialog.

The app currently loads web fonts from Google Fonts. When using the hosted app, the browser makes requests to Google to retrieve those fonts. See [SECURITY.md](SECURITY.md) for security and privacy reporting details.

## Run locally

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- pnpm `11.9.0` (the repository pins this version in `package.json`)

### Setup

```bash
git clone https://github.com/toanle88/nova.git
cd nova
pnpm install --frozen-lockfile
pnpm dev
```

Vite prints the local development URL in the terminal. To create and preview a production build:

```bash
pnpm build
pnpm preview
```

## Available commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server. |
| `pnpm build` | Type-check and build the production app. |
| `pnpm preview` | Serve the production build locally. |
| `pnpm lint` | Run ESLint. |
| `pnpm exec vitest run` | Run the test suite once. |

## Deployment

The GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the app with pnpm and deploys the prebuilt `dist/` directory to Azure Static Web Apps when changes are pushed to `main`. Configure the `AZURE_STATIC_WEB_APPS_API_TOKEN` repository secret in GitHub Actions before enabling deployment. Azure's build step is skipped because the workflow already creates the production build.

## Project documentation

- [Architecture](ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Roadmap](ROADMAP.md)

## Contributing

Bug reports, ideas, and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

Nova is released under the [MIT License](LICENSE). Third-party dependencies and assets retain their respective licenses.
