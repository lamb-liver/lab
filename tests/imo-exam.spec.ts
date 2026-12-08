import { expect, test } from '@playwright/test';

import { publishedImoSlugs } from '../src/test/contentSlugs';

for (const english of [false, true]) {
  test(
    english ? 'English IMO filter and figures' : 'Chinese IMO filter and figures',
    async ({ page }) => {
      await page.setViewportSize({ width: english ? 1280 : 390, height: 844 });
      const base = (english ? '/en' : '') + '/exam/';
      await page.goto(base);
      await page.getByRole('button', { name: 'IMO', exact: true }).click();
      const cards = page.locator('[data-card-grid] a:visible');
      const expected = publishedImoSlugs();
      expect(publishedImoSlugs(true)).toEqual(expected);
      await expect(cards).toHaveCount(expected.length);
      const links = await cards.evaluateAll((nodes) =>
        nodes.map((a) => (a as HTMLAnchorElement).pathname),
      );
      expect(links.map((path) => path.replace(/\/$/, '').slice(base.length)).sort()).toEqual(
        [...expected].sort(),
      );
      for (const href of links) {
        await page.goto(href);
        const figure = page.locator('.imo-figure');
        await expect(figure).toBeVisible();
        const slider = figure.getByRole('slider').first();
        await slider.press('End');
        if (href.includes('2019-5-coins')) {
          await expect(figure).toContainText(english ? 'TTT · Steps left 0' : 'TTT · 剩餘步數 0');
          await figure
            .getByRole('combobox', { name: english ? 'Coins' : '硬幣數', exact: true })
            .selectOption('4');
          await figure
            .getByRole('combobox', { name: english ? 'Initial state' : '起始排列' })
            .selectOption('TTTT');
          await expect(figure).toContainText(english ? 'TTTT · Steps left 0' : 'TTTT · 剩餘步數 0');
        }
        if (href.includes('turbo'))
          await expect(figure).toContainText(english ? 'Reached bottom' : '抵達底列');
        if (href.includes('pebbles')) await expect(figure).toContainText('2 / 2 / 2');
        if (href.includes('radicals'))
          await expect(figure.locator('tfoot td').first()).not.toHaveText('1.0000');
        if (href.includes('windmill')) {
          await figure
            .getByRole('combobox', { name: english ? 'Starting line' : '起始線' })
            .selectOption('0');
          await expect(figure).toContainText('0 / 6');
          await figure
            .getByRole('combobox', { name: english ? 'Number of points' : '點數' })
            .selectOption('6');
          await figure
            .getByRole('combobox', { name: english ? 'Starting line' : '起始線' })
            .selectOption('3');
          await expect(figure).toContainText('2 / 3');
        }
        expect(await page.locator('.katex-error').count()).toBe(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
    },
  );
}
