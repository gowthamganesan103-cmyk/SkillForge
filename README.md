# SkillForge

SkillForge is a complete, responsive frontend demo for a modern online learning and career development platform built with **React 19, Vite, Tailwind CSS, React Router, Lucide Icons, Vitest, and Playwright**.

> **Demo disclaimer:** Authentication, roles, payments/pricing, enrollment, progress, certificates, and analytics are simulated strictly in the browser using `localStorage`. Do **not** use real passwords or sensitive data.

## Modules & Features

### Public Website
- Landing page with hero preview, platform features, popular courses, learning categories, testimonials, pricing tiers, and interactive FAQ accordion
- About, Features, Contact (validated demo form), Privacy Policy, Terms & Conditions, Help Center, Support ticket form, and 404 Not Found page

### Authentication (Demo)
- Login with password visibility toggle, Remember Me, demo role selector (`student`, `instructor`, `admin`), and Forgot/Reset Password demo flows
- Registration with validation and password confirmation
- Protected routes with `RequireAuth` and `allowedRoles` enforcement

### Student Experience
- Student dashboard with learning stats, course progress, weekly activity chart, upcoming deadlines, recent updates, and milestone roadmap
- Responsive Course Catalog (`/courses`) with search, category/level/price filters, sorting, enrollment, wishlist, and bookmarks
- Course Details (`/courses/:courseId`), My Courses (`/my-courses`), Wishlist & Bookmarks (`/wishlist`), and Global Search (`/search`)
- Course Player (`/learn/:courseId`) with simulated video stage, curriculum navigation, completion toggles, persistent notes, and resources
- Interactive Quiz & Assignments (`/learn/:courseId/quiz`) and printable Certificates (`/certificates`)

### Instructor & Admin Dashboards
- **Instructor (`/instructor`):** Overview KPIs, course creator/editor with curriculum builder, publish/draft table, students & earnings analytics with CSV export, and review replies
- **Admin (`/admin`):** Platform overview, user management (search, role filter, role update, suspend/activate), course approvals/archiving, category management, analytics, and auditable CSV activity logs

### Account & Community
- Profile editing, Settings (notifications, privacy, password validation, theme toggle, reset workspace), Notifications Center, Discussion Forum, Messages inbox, and Leaderboard & Achievements

### Design System
Exported from `src/components/ui/index.jsx`: `Button`, `Input`, `Select`, `Textarea`, `Card`, `Badge`, `Avatar`, `Spinner`, `EmptyState`, `ErrorState`, `Skeleton`, `Tooltip`, `Modal`, `Tabs`, `Dropdown`, `ToastProvider`/`useToast`. Supports light and dark themes via CSS tokens.

## Getting Started

```sh
npm ci
npm run dev
```

## Scripts

```sh
npm test          # Run Vitest unit & integration suite
npm run test:e2e  # Run Playwright end-to-end & responsive specs
npm run build     # Create production build in dist/
npm run lint      # Run oxlint
```

## Demo Access
Use any valid email address and any password of 8+ characters on `/login` and choose your role:
- `student` — Student dashboard, courses, player, community, profile
- `instructor` — Adds `/instructor` studio routes
- `admin` — Grants access to both `/instructor` and `/admin` routes

## Documentation & Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the complete provider architecture, route map, design tokens, and accessibility conventions.

## Known Limitations
- All data is client-side (`localStorage`) with no backend API, email delivery, real payment processing, or video streaming.
- On some Windows environments with Application Control policies, the optional native `oxlint` binary may be blocked by OS policy.
