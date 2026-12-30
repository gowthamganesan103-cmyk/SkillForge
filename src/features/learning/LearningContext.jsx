import { useEffect, useMemo, useState } from 'react'
import { LearningContext } from './learning-context.js'
import {
  initialActivityLogs,
  initialCategories,
  initialCourses,
  initialDiscussions,
  initialEnrollments,
  initialMessages,
  initialNotifications,
  initialReviews,
  initialUsers,
} from '../../data/seedData.js'

const STORAGE_KEY = 'skillforge-learning-state-v1'

function createDefaultState() {
  return {
    courses: initialCourses,
    categories: initialCategories,
    enrollments: initialEnrollments,
    wishlist: ['sql-analytics-foundations', 'accessible-web-engineering'],
    bookmarks: ['ui-design-fundamentals'],
    lessonNotes: { l1: 'Keep heading/body size ratio above 1.25 for clarity.' },
    quizResults: {},
    assignments: {},
    notifications: initialNotifications,
    reviews: initialReviews,
    discussions: initialDiscussions,
    conversations: initialMessages,
    users: initialUsers,
    activityLogs: initialActivityLogs,
    settings: {
      emailUpdates: true,
      deadlineReminders: true,
      weeklyDigest: false,
      publicProfile: true,
      showStreakOnLeaderboard: true,
    },
    profile: {
      bio: 'Lifelong learner building accessible product design and frontend engineering skills.',
      title: 'Product Designer & Developer',
      location: 'Remote',
      avatarTone: 'violet',
    },
    supportTickets: [],
  }
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return createDefaultState()
    return { ...createDefaultState(), ...parsed }
  } catch {
    return createDefaultState()
  }
}

export function getCourseProgress(course, enrollment) {
  if (!course || !enrollment || !course.lessons?.length) return 0
  const completed = enrollment.completedLessons.filter((id) =>
    course.lessons.some((lesson) => lesson.id === id),
  ).length
  return Math.round((completed / course.lessons.length) * 100)
}

export function LearningProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Remain usable when storage is unavailable.
    }
  }, [state])

  const value = useMemo(() => {
    const logActivity = (prev, actor, action) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        actor,
        action,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      },
      ...prev.activityLogs,
    ]

    return {
      ...state,
      getProgress: (courseId) => {
        const course = state.courses.find((item) => item.id === courseId)
        return getCourseProgress(course, state.enrollments[courseId])
      },
      enrollInCourse: (courseId) =>
        setState((prev) => {
          if (prev.enrollments[courseId]) return prev
          const course = prev.courses.find((item) => item.id === courseId)
          return {
            ...prev,
            enrollments: {
              ...prev.enrollments,
              [courseId]: { completedLessons: [], enrolledAt: new Date().toISOString().slice(0, 10) },
            },
            notifications: [
              {
                id: `n-${Date.now()}`,
                title: 'Enrollment confirmed',
                message: `You enrolled in ${course?.title || 'a new course'}.`,
                time: 'Just now',
                read: false,
                category: 'course',
              },
              ...prev.notifications,
            ],
          }
        }),
      toggleLessonComplete: (courseId, lessonId) =>
        setState((prev) => {
          const enrollment = prev.enrollments[courseId] || {
            completedLessons: [],
            enrolledAt: new Date().toISOString().slice(0, 10),
          }
          const exists = enrollment.completedLessons.includes(lessonId)
          const completedLessons = exists
            ? enrollment.completedLessons.filter((id) => id !== lessonId)
            : [...enrollment.completedLessons, lessonId]
          return {
            ...prev,
            enrollments: {
              ...prev.enrollments,
              [courseId]: { ...enrollment, completedLessons },
            },
          }
        }),
      toggleWishlist: (courseId) =>
        setState((prev) => ({
          ...prev,
          wishlist: prev.wishlist.includes(courseId)
            ? prev.wishlist.filter((id) => id !== courseId)
            : [...prev.wishlist, courseId],
        })),
      toggleBookmark: (courseId) =>
        setState((prev) => ({
          ...prev,
          bookmarks: prev.bookmarks.includes(courseId)
            ? prev.bookmarks.filter((id) => id !== courseId)
            : [...prev.bookmarks, courseId],
        })),
      saveLessonNote: (lessonId, text) =>
        setState((prev) => ({
          ...prev,
          lessonNotes: { ...prev.lessonNotes, [lessonId]: text },
        })),
      recordQuizResult: (courseId, score, total) =>
        setState((prev) => ({
          ...prev,
          quizResults: {
            ...prev.quizResults,
            [courseId]: { score, total, percentage: Math.round((score / total) * 100), submittedAt: new Date().toISOString().slice(0, 10) },
          },
        })),
      submitAssignment: (courseId, submissionText) =>
        setState((prev) => ({
          ...prev,
          assignments: {
            ...prev.assignments,
            [courseId]: { text: submissionText.trim(), status: 'Submitted', submittedAt: new Date().toISOString().slice(0, 10) },
          },
        })),
      markNotificationRead: (id) =>
        setState((prev) => ({
          ...prev,
          notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      markAllNotificationsRead: () =>
        setState((prev) => ({
          ...prev,
          notifications: prev.notifications.map((n) => ({ ...n, read: true })),
        })),
      clearNotifications: () => setState((prev) => ({ ...prev, notifications: [] })),
      saveCourse: (courseData) =>
        setState((prev) => {
          const exists = prev.courses.some((item) => item.id === courseData.id)
          const courses = exists
            ? prev.courses.map((item) => (item.id === courseData.id ? { ...item, ...courseData, updatedAt: new Date().toISOString().slice(0, 10) } : item))
            : [{ ...courseData, students: 0, rating: 0, reviewCount: 0, updatedAt: new Date().toISOString().slice(0, 10) }, ...prev.courses]
          return {
            ...prev,
            courses,
            activityLogs: logActivity(prev, courseData.instructor || 'Instructor', `${exists ? 'Updated' : 'Created'} course "${courseData.title}"`),
          }
        }),
      updateCourseStatus: (courseId, status, actor = 'Admin') =>
        setState((prev) => {
          const target = prev.courses.find((c) => c.id === courseId)
          return {
            ...prev,
            courses: prev.courses.map((c) => (c.id === courseId ? { ...c, status } : c)),
            activityLogs: logActivity(prev, actor, `Set "${target?.title || courseId}" to ${status}`),
          }
        }),
      addCategory: (category) =>
        setState((prev) => ({
          ...prev,
          categories: [...prev.categories, category],
          activityLogs: logActivity(prev, 'Admin', `Added category "${category.name}"`),
        })),
      deleteCategory: (categoryId) =>
        setState((prev) => ({
          ...prev,
          categories: prev.categories.filter((c) => c.id !== categoryId),
        })),
      toggleUserStatus: (userId) =>
        setState((prev) => {
          const target = prev.users.find((u) => u.id === userId)
          const nextStatus = target?.status === 'Active' ? 'Suspended' : 'Active'
          return {
            ...prev,
            users: prev.users.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u)),
            activityLogs: logActivity(prev, 'Admin', `Marked ${target?.email || userId} as ${nextStatus}`),
          }
        }),
      updateUserRole: (userId, role) =>
        setState((prev) => ({
          ...prev,
          users: prev.users.map((u) => (u.id === userId ? { ...u, role } : u)),
        })),
      replyToReview: (reviewId, reply) =>
        setState((prev) => ({
          ...prev,
          reviews: prev.reviews.map((r) => (r.id === reviewId ? { ...r, reply: reply.trim() } : r)),
        })),
      addReview: (review) =>
        setState((prev) => ({
          ...prev,
          reviews: [{ ...review, id: `rev-${Date.now()}`, date: new Date().toISOString().slice(0, 10), reply: '' }, ...prev.reviews],
        })),
      addDiscussion: (title, category, author) =>
        setState((prev) => ({
          ...prev,
          discussions: [
            { id: `d-${Date.now()}`, title: title.trim(), category, author, createdAt: new Date().toISOString().slice(0, 10), likes: 0, replies: [] },
            ...prev.discussions,
          ],
        })),
      addDiscussionReply: (discussionId, author, body) =>
        setState((prev) => ({
          ...prev,
          discussions: prev.discussions.map((d) =>
            d.id === discussionId
              ? { ...d, replies: [...d.replies, { id: `rep-${Date.now()}`, author, body: body.trim(), createdAt: new Date().toISOString().slice(0, 10) }] }
              : d,
          ),
        })),
      likeDiscussion: (discussionId) =>
        setState((prev) => ({
          ...prev,
          discussions: prev.discussions.map((d) => (d.id === discussionId ? { ...d, likes: d.likes + 1 } : d)),
        })),
      sendMessage: (conversationId, sender, text) =>
        setState((prev) => ({
          ...prev,
          conversations: prev.conversations.map((c) =>
            c.id === conversationId
              ? { ...c, unread: false, messages: [...c.messages, { id: `msg-${Date.now()}`, sender, text: text.trim(), time: 'Just now' }] }
              : c,
          ),
        })),
      updateSettings: (partial) =>
        setState((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } })),
      updateProfile: (partial) =>
        setState((prev) => ({ ...prev, profile: { ...prev.profile, ...partial } })),
      addSupportTicket: (ticket) =>
        setState((prev) => ({
          ...prev,
          supportTickets: [{ ...ticket, id: `t-${Date.now()}`, status: 'Open', createdAt: new Date().toISOString().slice(0, 10) }, ...prev.supportTickets],
        })),
      resetDemoData: () => setState(createDefaultState()),
    }
  }, [state])

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
}
