import { expect, test } from '@playwright/test';
import { randomPointsLayout, squareToScreen } from '../src/systems/rendering/randomPointsAreaProbabilityExamRender';

for (const mobile of [false, true]) {
  test.describe(mobile ? 'mobile' : 'desktop', () => {
    test.use({ viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 }, hasTouch: mobile });

    test('changing the cubic term preserves the midpoint', async ({ page }) => {
      await page.goto('/exam/gaokao-2024-i-log-symmetry-center/');
      const slider = page.getByRole('slider', { name: '立方項' });
      await slider.scrollIntoViewIfNeeded();
      const pair = page.locator('.exam-interactive-explore__result').last();
      const before = await pair.innerText();
      await slider.press('End');
      await expect(slider).toHaveValue('30');
      await expect(pair).not.toHaveText(before);
      const heights = (await pair.innerText()).replaceAll('−', '-').split(',').map(Number);
      expect((heights[0] + heights[1]) / 2).toBeCloseTo(1, 2);
    });

    test('dragging the square point updates the triangle area', async ({ page }) => {
      await page.goto('/exam/amc12a-2024-20-random-points-area-probability/');
      const canvas = page.locator('.exam-interactive-explore canvas');
      await canvas.scrollIntoViewIfNeeded();
      const box = (await canvas.boundingBox())!;
      const layout = randomPointsLayout(box.width, box.height);
      const point = (fraction: number, y: number) => {
        const local = squareToScreen(layout, fraction, y);
        return { x: box.x + local.x, y: box.y + local.y };
      };
      const start = point(0.8, 0.7);
      const end = point(0.4, 0.5);
      if (mobile) {
        const session = await page.context().newCDPSession(page);
        await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] });
        await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [end] });
        await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      } else {
        await page.mouse.move(start.x, start.y);
        await page.mouse.down();
        await page.mouse.move(end.x, end.y, { steps: 5 });
        await page.mouse.up();
      }
      const ratio = page.getByText(/^面積比 xy=/);
      await expect(ratio).toContainText('（小於一半）');
      expect(Number((await ratio.innerText()).match(/xy=([\d.]+)/)![1])).toBeCloseTo(0.2, 1);
    });

    test('draws accumulate and reset', async ({ page }) => {
      await page.goto('/exam/gaokao-2025-i-distinct-balls-expectation/');
      const result = page.locator('.exam-interactive-explore__result');
      await page.getByRole('button', { name: '抽一輪' }).click();
      await expect(result).toHaveText(/^[123]\.000（1 輪）$/);
      await page.getByRole('button', { name: '抽 100 輪' }).click();
      await expect(result).toContainText('（101 輪）');
      await page.getByRole('button', { name: '重設' }).click();
      await expect(result).toHaveText('還沒抽');
    });
  });
}
