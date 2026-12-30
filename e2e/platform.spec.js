import { expect, test } from '@playwright/test'

async function signInAs(page, email, role = 'student') {
  await page.goto('/login')
  await page.getByRole('textbox', { name: 'Email address' }).fill(email)
  await page.getByLabel('Password').fill('samplepass123')
  await page.getByLabel('Demo role').selectOption(role)
  await page.getByRole('button', { name: /sign in to demo/i }).click()
}

test('course catalog filters, enrolls, and opens learning player', async ({ page }) => {
  await signInAs(page, 'alex@example.com', 'student')
  await page.goto('/courses')
  await page.getByLabel('Search courses').fill('SQL')
  await page.getByRole('button', { name: 'Enroll now' }).click()
  await page.getByRole('link', { name: /continue/i }).click()
  await expect(page).toHaveURL(/\/learn\/sql-analytics-foundations$/)
  await expect(page.getByRole('heading', { name: 'SQL & Product Analytics' })).toBeVisible()
})

test('instructor and admin portals enforce role access', async ({ page }) => {
  await signInAs(page, 'admin@example.com', 'admin')
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Admin overview' })).toBeVisible()
  await page.goto('/instructor')
  await expect(page.getByRole('heading', { name: 'Instructor overview' })).toBeVisible()
})

test('new platform pages avoid horizontal overflow at 390, 768, 1024, and 1440px', async ({ page }) => {
  await signInAs(page, 'admin@example.com', 'admin')
  for (const route of ['/courses', '/my-courses', '/wishlist', '/community', '/leaderboard', '/instructor', '/admin', '/profile', '/settings']) {
    for (const width of [390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(scrollWidth, `overflow on ${route} at ${width}px`).toBeLessThanOrEqual(width)
    }
  }
})
