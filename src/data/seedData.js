export const initialCategories = [
  { id: 'design', name: 'Design', description: 'UI, UX, systems, and prototyping', color: 'violet' },
  { id: 'development', name: 'Development', description: 'Frontend, backend, and full-stack engineering', color: 'blue' },
  { id: 'data', name: 'Data & AI', description: 'Analytics, SQL, Python, and applied ML', color: 'green' },
  { id: 'career', name: 'Career', description: 'Portfolios, interviews, and product leadership', color: 'orange' },
]

export const initialCourses = [
  {
    id: 'ui-design-fundamentals',
    title: 'UI Design Fundamentals',
    subtitle: 'Master layout grids, typography, color hierarchy, and responsive interfaces.',
    category: 'Design',
    level: 'Beginner',
    price: 49,
    rating: 4.9,
    reviewCount: 318,
    students: 2480,
    durationHours: 8.5,
    instructorId: 'inst-1',
    instructor: 'Maya Chen',
    instructorRole: 'Staff Product Designer',
    initials: 'UI',
    color: 'violet',
    status: 'Published',
    featured: true,
    updatedAt: '2026-12-10',
    deadline: '2027-01-12',
    description:
      'Build confident visual design intuition through practical critiques, spacing scales, accessible contrast ratios, and component systems.',
    outcomes: [
      'Construct balanced responsive grid layouts',
      'Apply typography and color tokens consistently',
      'Audit interfaces for WCAG contrast and focus states',
    ],
    lessons: [
      { id: 'l1', title: 'Principles of visual hierarchy', duration: '12 min', summary: 'Learn how scale, contrast, and proximity guide attention.', resource: 'Hierarchy-Checklist.pdf' },
      { id: 'l2', title: 'Typography scales & rhythm', duration: '18 min', summary: 'Pair typefaces and define fluid heading ratios.', resource: 'Type-Scale-Starter.json' },
      { id: 'l3', title: 'Color tokens & dark mode', duration: '21 min', summary: 'Design semantic palettes with accessible contrast.', resource: 'Color-Tokens-Guide.pdf' },
      { id: 'l4', title: 'Responsive component spacing', duration: '16 min', summary: 'Adapt cards and navigation across mobile and desktop.', resource: 'Spacing-System.fig' },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which factor most strongly establishes visual hierarchy on a dense page?',
        options: ['Random accent colors', 'Scale and contrast differences', 'Extra borders around every element', 'Smaller line heights'],
        correctIndex: 1,
      },
      {
        id: 'q2',
        question: 'What is the minimum WCAG AA contrast ratio for normal body text?',
        options: ['2.0:1', '3.0:1', '4.5:1', '9.0:1'],
        correctIndex: 2,
      },
      {
        id: 'q3',
        question: 'Why use semantic color tokens instead of hardcoded hex values?',
        options: ['They make theming like dark mode maintainable', 'They reduce HTML tags', 'They disable focus outlines', 'They avoid CSS variables'],
        correctIndex: 0,
      },
    ],
    assignment: {
      title: 'Redesign a course summary card',
      instructions: 'Apply a consistent 4px spacing scale, semantic status badges, and accessible contrast in both light and dark themes.',
      dueDate: '2027-01-12',
    },
  },
  {
    id: 'modern-react-from-scratch',
    title: 'Modern React from Scratch',
    subtitle: 'Hooks, routing, state architecture, and testing with React 19 and Vite.',
    category: 'Development',
    level: 'Intermediate',
    price: 79,
    rating: 4.8,
    reviewCount: 412,
    students: 3820,
    durationHours: 14,
    instructorId: 'inst-2',
    instructor: 'Jordan Lee',
    instructorRole: 'Principal Frontend Engineer',
    initials: 'RE',
    color: 'blue',
    status: 'Published',
    featured: true,
    updatedAt: '2026-12-18',
    deadline: '2027-01-18',
    description:
      'Go beyond toy tutorials by building accessible, tested React applications using composition patterns, client-side routing, and clean state boundaries.',
    outcomes: [
      'Architect reusable React components with hooks',
      'Implement accessible forms and protected routes',
      'Write reliable Vitest and Testing Library specs',
    ],
    lessons: [
      { id: 'r1', title: 'Thinking in React components', duration: '15 min', summary: 'Split UI into composable, predictable pieces.', resource: 'Component-Patterns.md' },
      { id: 'r2', title: 'State, effects, and context', duration: '24 min', summary: 'Manage local and shared state without unnecessary renders.', resource: 'Hooks-Cheatsheet.pdf' },
      { id: 'r3', title: 'React Router & protected routes', duration: '19 min', summary: 'Handle nested layouts, params, and role guards.', resource: 'Routing-Blueprint.md' },
      { id: 'r4', title: 'Testing user workflows with Vitest', duration: '22 min', summary: 'Verify accessibility and interactions with Testing Library.', resource: 'Testing-Guide.pdf' },
    ],
    quiz: [
      {
        id: 'rq1',
        question: 'When should you lift state up in React?',
        options: ['Always to the window object', 'When sibling components need to stay synchronized', 'Only for CSS colors', 'Never use shared state'],
        correctIndex: 1,
      },
      {
        id: 'rq2',
        question: 'Which query strategy best reflects how assistive tech finds buttons?',
        options: ['getByTestId', 'querySelector', 'getByRole', 'getElementsByClassName'],
        correctIndex: 2,
      },
      {
        id: 'rq3',
        question: 'What is the purpose of a cleanup function in useEffect?',
        options: ['To force a reload', 'To cancel listeners or timers before unmount/rerun', 'To mutate props', 'To skip rendering'],
        correctIndex: 1,
      },
    ],
    assignment: {
      title: 'Build a filterable catalog view',
      instructions: 'Implement search, category filtering, sorting, and an empty state with full keyboard support.',
      dueDate: '2027-01-18',
    },
  },
  {
    id: 'product-designers-toolkit',
    title: 'The Product Designer’s Toolkit',
    subtitle: 'Discovery interviews, roadmaps, stakeholder critiques, and portfolios.',
    category: 'Career',
    level: 'Beginner',
    price: 0,
    rating: 4.7,
    reviewCount: 194,
    students: 1960,
    durationHours: 6,
    instructorId: 'inst-3',
    instructor: 'Sam Rivera',
    instructorRole: 'Design Manager',
    initials: 'PD',
    color: 'orange',
    status: 'Published',
    featured: true,
    updatedAt: '2026-12-02',
    deadline: '2027-01-24',
    description:
      'Turn projects into compelling case studies and learn practical habits for collaborating with product managers and engineers.',
    outcomes: [
      'Frame measurable product problem statements',
      'Structure clear portfolio case studies',
      'Communicate trade-offs during design reviews',
    ],
    lessons: [
      { id: 'p1', title: 'Framing user problems', duration: '14 min', summary: 'Connect user research to business goals.', resource: 'Problem-Brief.docx' },
      { id: 'p2', title: 'Running effective critiques', duration: '17 min', summary: 'Give and receive actionable design feedback.', resource: 'Critique-Script.pdf' },
      { id: 'p3', title: 'Case study storytelling', duration: '20 min', summary: 'Highlight constraints, decisions, and outcomes.', resource: 'Portfolio-Template.pdf' },
    ],
    quiz: [
      {
        id: 'pq1',
        question: 'What makes a portfolio case study stand out?',
        options: ['Only final mockups', 'Clear problem, decisions, trade-offs, and impact', 'Long paragraphs with no visuals', 'Hiding project constraints'],
        correctIndex: 1,
      },
      {
        id: 'pq2',
        question: 'What is the main goal of a design critique?',
        options: ['Debating personal taste', 'Improving alignment with user and product goals', 'Avoiding feedback', 'Shipping without review'],
        correctIndex: 1,
      },
    ],
    assignment: {
      title: 'Draft a one-page case study outline',
      instructions: 'Summarize a real or sample project using context, constraints, solution iterations, and measurable outcome.',
      dueDate: '2027-01-24',
    },
  },
  {
    id: 'sql-analytics-foundations',
    title: 'SQL & Product Analytics',
    subtitle: 'Write clean queries, cohort analyses, and executive-ready dashboards.',
    category: 'Data & AI',
    level: 'Beginner',
    price: 59,
    rating: 4.8,
    reviewCount: 256,
    students: 2140,
    durationHours: 9.5,
    instructorId: 'inst-2',
    instructor: 'Jordan Lee',
    instructorRole: 'Principal Frontend Engineer',
    initials: 'SQ',
    color: 'green',
    status: 'Published',
    featured: false,
    updatedAt: '2026-12-15',
    deadline: '2027-02-01',
    description:
      'Analyze retention, conversion funnels, and feature adoption using practical SQL patterns and clear data storytelling.',
    outcomes: [
      'Join, aggregate, and filter relational tables accurately',
      'Use window functions for rolling metrics and rankings',
      'Translate query results into crisp visual summaries',
    ],
    lessons: [
      { id: 's1', title: 'SELECT, WHERE, and GROUP BY', duration: '16 min', summary: 'Build dependable summary queries.', resource: 'SQL-Basics.sql' },
      { id: 's2', title: 'JOIN patterns without duplicates', duration: '21 min', summary: 'Understand inner, left, and cardinality pitfalls.', resource: 'Joins-Workbook.sql' },
      { id: 's3', title: 'Window functions in practice', duration: '23 min', summary: 'Calculate retention cohorts and running totals.', resource: 'Window-Functions.sql' },
    ],
    quiz: [
      {
        id: 'sq1',
        question: 'Which clause filters rows after aggregation with GROUP BY?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        correctIndex: 1,
      },
      {
        id: 'sq2',
        question: 'Which join preserves all rows from the left table?',
        options: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN', 'SELF JOIN'],
        correctIndex: 2,
      },
    ],
    assignment: {
      title: 'Compute weekly active learner retention',
      instructions: 'Write a SQL query grouping learners by signup week and calculating returning percentages.',
      dueDate: '2027-02-01',
    },
  },
  {
    id: 'accessible-web-engineering',
    title: 'Accessible Web Engineering',
    subtitle: 'Build WCAG 2.2 AA interfaces with ARIA, keyboard support, and testing.',
    category: 'Development',
    level: 'Advanced',
    price: 89,
    rating: 4.9,
    reviewCount: 168,
    students: 1290,
    durationHours: 11,
    instructorId: 'inst-1',
    instructor: 'Maya Chen',
    instructorRole: 'Staff Product Designer',
    initials: 'A1',
    color: 'violet',
    status: 'Published',
    featured: true,
    updatedAt: '2026-12-20',
    deadline: '2027-02-10',
    description:
      'Master focus management, semantic landmarks, screen-reader announcements, and automated accessibility testing.',
    outcomes: [
      'Implement accessible dialogs, drawers, and tabs',
      'Design clear error summaries and live regions',
      'Verify keyboard navigation across viewports',
    ],
    lessons: [
      { id: 'a1', title: 'Semantic HTML before ARIA', duration: '14 min', summary: 'Choose native landmarks and controls first.', resource: 'Semantics-Audit.pdf' },
      { id: 'a2', title: 'Focus traps and restoration', duration: '20 min', summary: 'Handle Escape, Tab, and Shift+Tab cleanly.', resource: 'Focus-Patterns.md' },
      { id: 'a3', title: 'Screen-reader live regions', duration: '17 min', summary: 'Announce async updates without noise.', resource: 'ARIA-Live-Guide.pdf' },
    ],
    quiz: [
      {
        id: 'aq1',
        question: 'What is the first rule of ARIA?',
        options: ['Add role attributes everywhere', 'Use native HTML elements whenever available', 'Hide labels visually only', 'Override Tab order manually'],
        correctIndex: 1,
      },
    ],
    assignment: {
      title: 'Audit a modal and navigation drawer',
      instructions: 'Document keyboard interactions, ARIA attributes, and color contrast checks.',
      dueDate: '2027-02-10',
    },
  },
  {
    id: 'ai-workflows-for-builders',
    title: 'Practical AI Workflows',
    subtitle: 'Design reliable evaluation loops, prompts, and human-in-the-loop tools.',
    category: 'Data & AI',
    level: 'Intermediate',
    price: 99,
    rating: 4.6,
    reviewCount: 92,
    students: 840,
    durationHours: 10,
    instructorId: 'inst-3',
    instructor: 'Sam Rivera',
    instructorRole: 'Design Manager',
    initials: 'AI',
    color: 'blue',
    status: 'Pending Review',
    featured: false,
    updatedAt: '2026-12-22',
    deadline: '2027-02-18',
    description:
      'Learn how to scope AI features responsibly, build golden evaluation sets, and present transparent uncertainty in UI.',
    outcomes: [
      'Design grounded assistant experiences',
      'Create repeatable evaluation checklists',
      'Measure quality, latency, and cost trade-offs',
    ],
    lessons: [
      { id: 'ai1', title: 'Scoping reliable AI features', duration: '18 min', summary: 'Pick high-value workflows with clear guardrails.', resource: 'AI-Scope-Sheet.pdf' },
      { id: 'ai2', title: 'Evaluation datasets & metrics', duration: '22 min', summary: 'Track regression risks objectively.', resource: 'Eval-Template.csv' },
    ],
    quiz: [
      {
        id: 'aiq1',
        question: 'Why create an evaluation dataset before iterating on prompts?',
        options: ['To skip user testing', 'To measure real improvements and catch regressions', 'To remove error handling', 'To hide latency'],
        correctIndex: 1,
      },
    ],
    assignment: {
      title: 'Draft a 10-case evaluation rubric',
      instructions: 'Define pass/fail criteria for an AI learning assistant.',
      dueDate: '2027-02-18',
    },
  },
]

export const initialEnrollments = {
  'ui-design-fundamentals': { completedLessons: ['l1', 'l2', 'l3'], enrolledAt: '2026-12-01' },
  'modern-react-from-scratch': { completedLessons: ['r1', 'r2'], enrolledAt: '2026-12-05' },
  'product-designers-toolkit': { completedLessons: ['p1'], enrolledAt: '2026-12-10' },
}

export const initialUsers = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@example.com', role: 'student', status: 'Active', courses: 3, joined: '2026-10-12' },
  { id: 'u2', name: 'Maya Chen', email: 'maya.chen@skillforge.demo', role: 'instructor', status: 'Active', courses: 2, joined: '2026-08-04' },
  { id: 'u3', name: 'Jordan Lee', email: 'jordan.lee@skillforge.demo', role: 'instructor', status: 'Active', courses: 2, joined: '2026-08-19' },
  { id: 'u4', name: 'Priya Nair', email: 'priya.nair@example.com', role: 'student', status: 'Active', courses: 5, joined: '2026-09-21' },
  { id: 'u5', name: 'Diego Morales', email: 'diego.m@example.com', role: 'student', status: 'Suspended', courses: 1, joined: '2026-11-02' },
  { id: 'u6', name: 'Sam Rivera', email: 'sam.rivera@skillforge.demo', role: 'instructor', status: 'Active', courses: 2, joined: '2026-09-01' },
  { id: 'u7', name: 'Elena Novak', email: 'elena.novak@skillforge.demo', role: 'admin', status: 'Active', courses: 0, joined: '2026-07-15' },
]

export const initialNotifications = [
  { id: 'n1', title: 'Lesson unlocked', message: 'Color tokens & dark mode is ready in UI Design Fundamentals.', time: '2 hours ago', read: false, category: 'course' },
  { id: 'n2', title: 'Upcoming deadline', message: 'Redesign a course summary card is due Jan 12, 2027.', time: '5 hours ago', read: false, category: 'deadline' },
  { id: 'n3', title: '7-day streak earned', message: 'You studied every day this week. Keep going!', time: '1 day ago', read: true, category: 'achievement' },
  { id: 'n4', title: 'New reply in Community', message: 'Maya Chen replied to your thread on typography scales.', time: '2 days ago', read: true, category: 'community' },
]

export const initialReviews = [
  { id: 'rev1', courseId: 'ui-design-fundamentals', author: 'Priya Nair', rating: 5, comment: 'Clear explanations and practical dark-mode examples.', date: '2026-12-19', reply: '' },
  { id: 'rev2', courseId: 'modern-react-from-scratch', author: 'Alex Morgan', rating: 5, comment: 'Testing Library chapter immediately helped me ship cleaner PRs.', date: '2026-12-20', reply: 'Glad it helped! Thanks for sharing.' },
  { id: 'rev3', courseId: 'sql-analytics-foundations', author: 'Marcus Hall', rating: 4, comment: 'Window functions finally clicked. Would love one more cohort exercise.', date: '2026-12-21', reply: '' },
]

export const initialDiscussions = [
  {
    id: 'd1',
    title: 'How do you structure semantic CSS tokens for dark mode?',
    category: 'Design',
    author: 'Priya Nair',
    createdAt: '2026-12-21',
    likes: 14,
    replies: [
      { id: 'rep1', author: 'Maya Chen', body: 'Start with primitive color ramps, then map surface, ink, and muted tokens inside .theme-dark.', createdAt: '2026-12-21' },
    ],
  },
  {
    id: 'd2',
    title: 'Best tips for keeping React tests fast in jsdom?',
    category: 'Development',
    author: 'Alex Morgan',
    createdAt: '2026-12-23',
    likes: 9,
    replies: [],
  },
]

export const initialMessages = [
  {
    id: 'm1',
    participant: 'Maya Chen',
    role: 'Instructor',
    unread: true,
    messages: [
      { id: 'msg1', sender: 'Maya Chen', text: 'Great progress on UI Design Fundamentals! Let me know if you want feedback on your card redesign.', time: '10:15 AM' },
    ],
  },
  {
    id: 'm2',
    participant: 'Jordan Lee',
    role: 'Instructor',
    unread: false,
    messages: [
      { id: 'msg2', sender: 'Jordan Lee', text: 'Remember to include an accessible empty state in your catalog filter assignment.', time: 'Yesterday' },
    ],
  },
]

export const initialActivityLogs = [
  { id: 'log1', actor: 'Elena Novak', action: 'Approved course "Accessible Web Engineering"', timestamp: '2026-12-23 14:22' },
  { id: 'log2', actor: 'Sam Rivera', action: 'Submitted "Practical AI Workflows" for review', timestamp: '2026-12-22 09:40' },
  { id: 'log3', actor: 'Elena Novak', action: 'Suspended account diego.m@example.com', timestamp: '2026-12-20 17:05' },
]

export const initialLeaderboard = [
  { id: 'lb1', name: 'Priya Nair', points: 2480, streak: 21, completedCourses: 5 },
  { id: 'lb2', name: 'Alex Morgan', points: 1890, streak: 7, completedCourses: 2 },
  { id: 'lb3', name: 'Noah Bennett', points: 1640, streak: 12, completedCourses: 3 },
  { id: 'lb4', name: 'Sofia Patel', points: 1410, streak: 5, completedCourses: 2 },
  { id: 'lb5', name: 'Liam Brooks', points: 1220, streak: 4, completedCourses: 1 },
]

export const helpArticles = [
  { id: 'h1', title: 'Getting started with your demo workspace', category: 'Account', summary: 'How demo authentication, roles, and localStorage persistence work.' },
  { id: 'h2', title: 'Enrolling in courses and tracking progress', category: 'Learning', summary: 'Mark lessons complete, take quizzes, and view certificates.' },
  { id: 'h3', title: 'Creating and publishing instructor courses', category: 'Instructors', summary: 'Build lessons, submit courses for review, and respond to student feedback.' },
  { id: 'h4', title: 'Managing users and course approvals', category: 'Admins', summary: 'Filter accounts, suspend access, and approve pending catalog items.' },
]
