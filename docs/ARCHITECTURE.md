# SkillForge Frontend Architecture

## Overview
SkillForge is a React 19 + Vite + Tailwind CSS online learning platform demo structured around clear module boundaries and shared `localStorage`-persisted state.

## Providers & State
- `AuthProvider` (`src/features/auth/AuthContext.jsx`): manages local demo user identity (`name`, `email`, `role`: `student` | `instructor` | `admin`). **Demo only — not production authentication.**
- `LearningProvider` (`src/features/learning/LearningContext.jsx`): central client-side store persisted under `skillforge-learning-state-v1` covering courses, categories, enrollments, lesson completion, notes, quizzes, assignments, wishlist, bookmarks, notifications, reviews, discussions, messages, users, activity logs, profile, settings, and support tickets.
- `ToastProvider` (`src/components/ui/feedback.jsx`): accessible live-region toast notifications.

## Design System
Reusable primitives exported from `src/components/ui/index.jsx`:
- Controls: `Button`, `Input`, `Select`, `Textarea`
- Layout & Display: `Card`, `Badge`, `Avatar`, `EmptyState`, `ErrorState`, `Skeleton`, `Spinner`
- Overlays & Navigation: `Modal`, `Tabs`, `Dropdown`, `Tooltip`, `ToastProvider`

Light and dark themes use CSS custom properties defined in `src/index.css` scoped under `.theme-dark`.

## Route Map
- **Public:** `/`, `/about`, `/features`, `/contact`, `/privacy`, `/terms`, `/help`, `/support`, `/courses`, `/courses/:courseId`, `/search`, `/login`, `/register`, `/forgot-password`, `/reset-password`
- **Authenticated (any demo role):** `/dashboard`, `/my-courses`, `/wishlist`, `/learn/:courseId`, `/learn/:courseId/quiz`, `/certificates`, `/profile`, `/settings`, `/notifications`, `/community`, `/messages`, `/leaderboard`
- **Instructor & Admin:** `/instructor`, `/instructor/courses`, `/instructor/courses/new`, `/instructor/courses/:courseId/edit`, `/instructor/analytics`, `/instructor/reviews`
- **Admin only:** `/admin`, `/admin/users`, `/admin/courses`, `/admin/categories`, `/admin/analytics`

## Accessibility & Responsiveness
- Skip-to-content link in `PublicLayout`
- Keyboard focus traps and Escape close in `Modal`
- Roving arrow-key navigation in `Tabs`
- Semantic landmarks, `role="alert"` validation errors, `role="status"` live updates, and `role="progressbar"` metrics
- Responsive grids and horizontally scrollable tables verified at 390px, 768px, 1024px, and 1440px in Playwright specs (`e2e/platform.spec.js`)
