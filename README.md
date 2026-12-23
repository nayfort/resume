# Vladyslav Mytrofanov · Resume

Bilingual developer resume with theme switching and downloadable PDFs in English and Ukrainian.

[Live Demo](https://nayfort.vercel.app/) · [PDF · English](https://nayfort.vercel.app/Vladyslav-Mytrofanov-en.pdf) · [PDF · Українська](https://nayfort.vercel.app/Vladyslav-Mytrofanov-ua.pdf)

## Overview

Switch between English and Ukrainian, browse work experience and skills, or download a two-page PDF in the selected language.

## Features

- Section navigation highlights the current section.
- Light and dark themes persist between visits.
- Contact links include one-click email copying with confirmation.
- Separate print styles keep the PDF layout independent of screen size.

## Tech Stack

React, TypeScript, Vite, Ant Design, i18next and Playwright.

## Getting Started

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+.

```bash
git clone https://github.com/nayfort/resume.git
cd resume
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173).

## Environment Variables

Local development and static builds require no environment variables.

## Available Scripts

| Command                | Description                                               |
| ---------------------- | --------------------------------------------------------- |
| `npm install`          | Installs all dependencies                                 |
| `npm run dev`          | Starts the development server                             |
| `npm run build`        | Type-checks and builds the app for production             |
| `npm run lint`         | Checks TypeScript and React code                          |
| `npm run preview`      | Previews the production build                             |
| `npm run format:check` | Checks consistent source formatting                       |
| `npm run pdf`          | Generate both PDF files in `public/`.                     |
| `npm run check`        | Run lint, formatting, build and browser checks.           |
| `npm run verify`       | Check code, translations and PDF files during deployment. |
| `npm test`             | Build and run Playwright tests.                           |

## Project Structure

```text
src/
├── assets/             # Profile photo and language flags
├── components/
│   ├── ui/             # Shared SectionCard, TagList, ExternalLink
│   ├── details/        # Header and footer
│   ├── resume/         # Resume sections
│   └── print.css       # Print-specific layout
├── data/               # Profile, section IDs, experience and skills
├── hooks/              # Theme, clipboard lifecycle, active section
└── utils/i18n/         # Typed translations and locale configuration
```

### Updating the resume

- Update contact details in `src/data/profile.ts`.
- Update employment metadata in `src/data/experience.ts` and technologies in `src/data/skills.ts`.
- Keep the English and Ukrainian JSON translations in `src/utils/i18n/locales` aligned. TypeScript checks translation keys against the English resource.
- Use `SectionCard` for titled resume sections, `TagList` for technology lists and `ExternalLink` for links that should preserve the resume tab.
- UI components render content; hooks own browser subscriptions and clipboard timer cleanup. Print styling is separate from screen styling.

After a content change, run `npm run pdf` and commit both regenerated files.

## Testing

Install Chromium before running the browser tests or generating PDFs.

```bash
npx playwright install chromium
npm run check
```

Playwright checks both language versions, PDF downloads, mobile layout and theme persistence.

## Deployment

Vercel runs `npm run verify` before publishing the static files in `dist/`. For a local preview, run `npm run build` followed by `npm run preview`.

## Contact

- **Email:** mitrofanovvladislav2004@gmail.com
- **LinkedIn:** [Vladyslav Mytrofanov](https://linkedin.com/in/nayfort)

## License

This project is open source and available under the [MIT License](LICENSE).
