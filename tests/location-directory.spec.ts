import {expect, test} from '@playwright/test';
import {branches, directionsUrl} from '../lib/branches';
import {siteOrigin} from '../lib/site';

test('every branch shortcut opens its address and contact details', async ({page}) => {
  await page.goto('/');
  for (const branch of branches) {
    await page.getByRole('tab', {name: new RegExp(branch.name.split(' (')[0], 'i')}).click();
    const details = page.getByRole('tabpanel').getByRole('link', {name: 'Branch address and contact details'});
    await details.click();
    await expect(page).toHaveURL(new RegExp('/locations/#' + branch.id + '$'));
    const section = page.locator('#' + branch.id);
    await expect(section).toBeInViewport();
    await expect(section.locator('address')).toHaveText(branch.address);
    await expect(section.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+' + branch.contact.phone);
    await expect(section.locator('a[target="_blank"]')).toHaveAttribute('href', directionsUrl(branch));
    await page.getByRole('link', {name: 'Back to Club 91 gyms'}).click();
    await expect(page.locator('#branches')).toBeInViewport();
  }
});

test.describe('static search content', () => {
  test.use({javaScriptEnabled: false});

  test('linked directory and branch markup are available without JavaScript', async ({page, request}) => {
    await page.goto('/');
    await page.getByRole('link', {name: 'All branch addresses and contacts'}).click();
    await expect(page).toHaveTitle('Gym locations, directions and contacts | Club 91 Gyms');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteOrigin + '/locations/');
    const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(data['@graph'].map((gym: {'@id': string}) => gym['@id'])).toEqual(
      branches.filter(b => !b.upcoming).map(b => siteOrigin + '/locations/#' + b.id),
    );
    await expect(page.locator('#rajpura')).toContainText('Opening soon');
    expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>' + siteOrigin + '/locations/</loc>');
  });
});
