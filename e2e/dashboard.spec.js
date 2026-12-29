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
