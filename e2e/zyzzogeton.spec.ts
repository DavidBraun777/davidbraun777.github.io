import { expect, test } from '@playwright/test'

test('opens the campus poster and serves its figures and PDF @cross-browser', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/research#research-zyzzogeton-2017')
  const card = page.locator('#research-zyzzogeton-2017')
  const preview = card.locator('img')
  await preview.scrollIntoViewIfNeeded()
  await expect.poll(() => preview.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await card.getByRole('link', { name: 'Explore the poster', exact: true }).click()
  await expect(page).toHaveURL(/\/research\/zyzzogeton-2017$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Long-Period Plasma Waves')
  const images = page.locator('article img')
  await expect(images).toHaveCount(3)
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  const pdf = '/posters/Braun-Engebretson-Zyzzogeton-2017.pdf'
  await expect(page.locator('article a[download]')).toHaveAttribute('href', pdf)
  const response = await request.get(pdf)
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
})
