# SkillForge

SkillForge is a frontend-only demo of a skill-learning and career-development platform. This first iteration establishes the responsive application shell, student learning overview, and the tools for building and testing future features.

> **Demo only:** Sign-in, course progress, learning statistics, and sample course data are illustrative. There is no backend, real authentication, course delivery, or certificate issuance.

## Features

- Public landing, About, Features, and course catalog placeholder pages.
- Responsive student dashboard at `/dashboard` with sample learning statistics and course progress.
- Light and dark appearance with the selected theme saved in local storage.
- Keyboard-visible focus, semantic landmarks, and accessible labels for controls and progress indicators.
- React Router navigation, Tailwind CSS, Lucide icons, Vitest/React Testing Library unit tests, and Playwright browser checks.
- Shared UI primitives and design tokens in `src/components/ui/`.

## Design system

Global design tokens for color, typography, spacing, radius, shadows, and focus rings live in `src/index.css`. Semantic surface, text, and brand tokens switch with the `.theme-dark` class.

Import reusable components from `src/components/ui/index.jsx`: `Button`, `Input`, `Select`, `Textarea`, `Card`, `Badge`, `Avatar`, `Spinner`, and `EmptyState`. Form controls connect their visible labels, hints, and validation messages to the native elements for assistive technology.

## Tech stack

React, Vite, JavaScript, Tailwind CSS, React Router, Recharts, Lucide React, Vitest, React Testing Library, and jsdom.

## Getting started

Requirements: Node.js 20.19+ and npm.

```sh
npm install
npm run dev
```

## Checks

```sh
npm test
npm run test:e2e
npm run build
npm run lint
```

## Screenshots

Screenshots will be added as the interface evolves.

## Project structure

```text
src/
  App.jsx                    Application routes and demo dashboard
  App.css                    Responsive student dashboard styles
  App.test.jsx               App shell and route behavior tests
  components/
    layout/PublicLayout.jsx  Shared public navigation and footer
    ui/                      Reusable UI components and tests
  pages/public/              Landing, About, and Features pages
  index.css                  Global styles and design tokens
  main.jsx                   React entry point and router
  test-setup.js              Testing Library matchers
e2e/
  dashboard.spec.js          Navigation, theme, and responsive checks
tailwind.config.js
vite.config.js
```

## Demo account

The dashboard is available at `/dashboard` and displays a sample student named Alex Morgan. No login is required and no credentials are used.

## Known limitations

- The course catalog is a placeholder; course information and progress are static examples.
- User accounts, administration, notifications, quizzes, certificates, and analytics are not connected to services.
- Local storage is only used to remember the appearance preference.

## Future enhancements

Expand the public pages, course discovery, learning flows, assessments, profile settings, and administration UI in separately tested increments.
