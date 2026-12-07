import { expect, test } from '@playwright/test';

for (const english of [false, true]) {
  test(
    english ? 'English IMO filter and figures' : 'Chinese IMO filter and figures',
    async ({ page }) => {
      await page.setViewportSize({ width: english ? 1280 : 390, height: 844 });
      const base = (english ? '/en' : '') + '/exam/';
      await page.goto(base);
      await page.getByRole('button', { name: 'IMO', exact: true }).click();
      const cards = page.locator('[data-card-grid] a:visible');
      await expect(cards).toHaveCount(4);
      const links = await cards.evaluateAll((nodes) =>
        nodes.map((a) => (a as HTMLAnchorElement).pathname),
      );
      for (const href of links) {
        await page.goto(href);
        const figure = page.locator('.imo-figure');
        await expect(figure).toBeVisible();
        const slider = figure.getByRole('slider').first();
        await slider.press('End');
        if (href.includes('turbo'))
          await expect(figure).toContainText(english ? 'Reached bottom' : '抵達底列');
        if (href.includes('pebbles')) await expect(figure).toContainText('2 / 2 / 2');
        if (href.includes('radicals'))
          await expect(figure.locator('tfoot td').first()).not.toHaveText('1.0000');
        if (href.includes('windmill')) {
          await figure.getByRole('combobox').selectOption('0');
          await expect(figure).toContainText('0 / 6');
        }
        expect(await page.locator('.katex-error').count()).toBe(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
      }
    },
  );
}
