import { expect, test } from '@playwright/test'

async function signInDemo(page) {
  await page.getByRole('textbox', { name: 'Email address' }).fill('alex@example.com')
  await page.getByLabel('Password').fill('samplepass123')
  await page.getByRole('button', { name: /sign in to demo/i }).click()
}

test('dashboard and course catalog navigation are available', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page).toHaveURL(/\/login$/)
  await signInDemo(page)
  await expect(page.getByRole('heading', { name: /Good morning, Alex/i })).toBeVisible()
  await expect(page.getByText('Demo dashboard · sample learning data')).toBeVisible()

  await page.getByRole('link', { name: 'Explore courses' }).first().click()
  await expect(page).toHaveURL(/\/courses$/)
  await expect(page.getByRole('heading', { name: 'Explore courses' })).toBeVisible()
})

test('public pages navigate to the existing student dashboard', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /build skills that move your career forward/i })).toBeVisible()

  await page.getByRole('link', { name: 'About', exact: true }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('heading', { name: /career growth begins with the skills you build/i })).toBeVisible()

  await page.getByRole('link', { name: 'Features', exact: true }).click()
  await expect(page).toHaveURL(/\/features$/)
  await expect(page.getByRole('heading', { name: /tools for a more intentional learning journey/i })).toBeVisible()

  await page.getByRole('link', { name: 'Student demo' }).first().click()
  await expect(page).toHaveURL(/\/login$/)
  await signInDemo(page)
  await expect(page).toHaveURL(/\/dashboard$/)
  await expect(page.getByRole('heading', { name: 'Continue learning' })).toBeVisible()
})

test('dashboard fits common desktop, tablet, and mobile viewports', async ({ page }) => {
  await page.goto('/dashboard')
  await signInDemo(page)

  for (const width of [1440, 768, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/dashboard')
    await expect(page.getByRole('heading', { name: /Good morning, Alex/i })).toBeVisible()

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(pageWidth, `horizontal overflow at ${width}px viewport`).toBeLessThanOrEqual(width)
  }
})

test('public pages fit desktop, tablet, and mobile viewports', async ({ page }) => {
  for (const route of ['/', '/about', '/features']) {
    for (const width of [1440, 768, 375]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)

      const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(pageWidth, `horizontal overflow on ${route} at ${width}px`).toBeLessThanOrEqual(width)
    }
  }
})

test('design tokens and dashboard respond to the saved theme selection', async ({ page }) => {
  await page.goto('/')
  const appShell = page.locator('.app-theme')

  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--color-primary-500').trim())).toBe('#7657e8')
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--surface').trim())).toBe('#ffffff')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(appShell).toHaveClass(/theme-dark/)
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--color-primary-500').trim())).toBe('#a28bff')
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--color-success-50').trim())).toBe('#18382e')
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--surface').trim())).toBe('#1d1d28')
  await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
})
