import { expect, test } from '@playwright/test';
import { branches } from '../lib/branches';

for (const width of [390, 1440]) {
  test(`internal links scroll to their destination at ${width}px`, async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({width, height: 900});
    await page.goto('/');
    const links = page.locator('a[href^="#"]');
    for (const link of await links.all()) {
      const mobileMenu = await link.evaluate(el => Boolean(el.closest('.mobile-menu')));
      if (mobileMenu) {
        if (width > 767) continue;
        await page.getByRole('button', {name:'Open navigation menu'}).click();
      }
      const classes = await link.getAttribute('class') ?? '';
      if (classes.includes('skip-link')) await link.focus();
      if (classes.includes('mobile-join')) {
        if (width > 767) continue;
        await page.locator('#inside').scrollIntoViewIfNeeded();
        await expect(link).toHaveClass(/visible/);
      }
      if (!await link.isVisible()) continue;
      const href = (await link.getAttribute('href'))!;
      const label = (await link.innerText()).toLowerCase();
      const branch = branches.find(item => label.includes(item.name.toLowerCase()));
      await link.scrollIntoViewIfNeeded();
      await link.click();
      await expect.poll(() => page.evaluate(() => location.hash)).toBe(href);
      if (branch && await link.evaluate(el => Boolean(el.closest('.club-route, .footer-grid')))) {
        expect(href).toBe('#branches');
        await expect(page.getByRole('tab', {selected: true})).toContainText(branch.name);
        await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'panel-' + branch.id);
      }
      const target = page.locator(href);
      await expect(target).toBeInViewport();
      await expect.poll(async () => (await target.boundingBox())!.y).toBeLessThan(225);
    }
  });
}
