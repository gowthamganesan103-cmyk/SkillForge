import { expect, test } from '@playwright/test'

test('dashboard and course catalog navigation are available', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Good morning, Alex' })).toBeVisible()
  await expect(page.getByText('Demo dashboard · sample learning data')).toBeVisible()

  await page.getByRole('link', { name: 'Explore courses' }).first().click()
  await expect(page).toHaveURL(/\/courses$/)
  await expect(page.getByRole('heading', { name: 'Explore courses' })).toBeVisible()
})

test('dashboard fits common desktop, tablet, and mobile viewports', async ({ page }) => {
  for (const width of [1440, 768, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Good morning, Alex' })).toBeVisible()

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(pageWidth, `horizontal overflow at ${width}px viewport`).toBeLessThanOrEqual(width)
  }
})

test('design tokens and dashboard respond to the saved theme selection', async ({ page }) => {
  await page.goto('/')
  const appShell = page.locator('.app-shell')

  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--color-primary-500').trim())).toBe('#7657e8')
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--surface').trim())).toBe('#ffffff')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(appShell).toHaveClass(/theme-dark/)
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--color-primary-500').trim())).toBe('#a28bff')
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--color-success-50').trim())).toBe('#18382e')
  await expect.poll(() => appShell.evaluate((element) => getComputedStyle(element).getPropertyValue('--surface').trim())).toBe('#1d1d28')
  await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
})
