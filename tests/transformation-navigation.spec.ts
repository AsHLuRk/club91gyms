import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`trial booking and transformation links at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const broken = await page.locator('a[href^="#"]').evaluateAll(links => links
      .map(link => link.getAttribute('href')!.slice(1))
      .filter(id => !document.getElementById(id)));
    expect(broken).toEqual([]);
    await page.getByRole('button', { name: 'BOOK A FREE TRIAL' }).click();
    const heading = page.getByRole('heading', { name: 'Book your free trial' });
    await expect(heading).toBeFocused();
    await expect(page.locator('#full-name')).toBeInViewport();
    await expect(page.locator('#enquiry-type')).toHaveValue('Free trial');
    const header = await page.locator('header.nav').boundingBox();
    expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
    await page.getByRole('link', { name: 'See before & after photos' }).click();
    await expect(page).toHaveURL(/#transformations$/);
    for (const label of ['Gagan’s story', 'Front-view progress', 'The 17 kg story', 'Side-view progress', 'Independent story']) {
      await page.getByRole('button', {name: label}).click();
      await page.locator('#transformations img').evaluateAll(images => Promise.all(images.map(img => (img as HTMLImageElement).decode())));
      await expect(page.locator('#transformations figcaption')).toHaveText(['before', 'after']);
    }
  });
}
