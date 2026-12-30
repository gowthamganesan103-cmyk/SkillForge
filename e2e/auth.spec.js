import { expect, test } from '@playwright/test'

test('protects the dashboard and returns the demo user to the requested location', async ({ page }) => {
  await page.goto('/dashboard?tab=progress#start')

  await expect(page).toHaveURL(/\/login$/)
  await page.getByRole('textbox', { name: 'Email address' }).fill('alex@example.com')
  await page.getByLabel('Password').fill('samplepass123')
  await page.getByRole('button', { name: /sign in to demo/i }).click()

  await expect(page).toHaveURL('/dashboard?tab=progress#start')
  await expect(page.getByRole('heading', { name: /Good morning, Alex/i })).toBeVisible()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('skillforge-demo-email'))).toBe('alex@example.com')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('skillforge-demo-password'))).toBeNull()

  await page.reload()
  await expect(page).toHaveURL('/dashboard?tab=progress#start')
  await expect(page.getByRole('heading', { name: /Good morning, Alex/i })).toBeVisible()
})

test('registers a local demo profile and clears it on logout', async ({ page }) => {
  await page.goto('/register')
  await page.getByRole('textbox', { name: 'Name' }).fill('Jordan Lee')
  await page.getByRole('textbox', { name: 'Email address' }).fill('jordan@example.com')
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('samplepass123')
  await page.getByLabel('Confirm password').fill('samplepass123')
  await page.getByRole('button', { name: /create demo account/i }).click()

  await expect(page).toHaveURL('/dashboard')
  await expect(page.getByRole('heading', { name: /Good morning, Jordan/i })).toBeVisible()
  await expect(page.getByText('Jordan Lee', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Log out of demo account' }).click()

  await expect(page).toHaveURL('/login')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('skillforge-demo-email'))).toBeNull()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('skillforge-demo-name'))).toBeNull()
})

test('login and registration forms fit mobile and desktop viewports', async ({ page }) => {
  for (const route of ['/login', '/register']) {
    for (const width of [375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)

      const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(pageWidth, `horizontal overflow on ${route} at ${width}px`).toBeLessThanOrEqual(width)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    }
  }
})
