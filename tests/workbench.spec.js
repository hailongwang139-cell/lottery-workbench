// 四彩种个人彩票工作台 · Playwright 回归冒烟测试（手机 + 桌面视口）
// 本地运行：npm install && npx playwright install chromium && npm test
// 默认测线上地址；测本地文件：BASE_URL=file:///path/to/index.html npm test
const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://hailongwang139-cell.github.io/lottery-workbench/';

for (const vp of [
  { name: '桌面', width: 1280, height: 800 },
  { name: '手机', width: 390, height: 844 },
]) {
  test.describe(vp.name + '视口', () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('页面打开、标题、台账、图表容器、主题切换', async ({ page }) => {
      const errors = [];
      page.on('pageerror', e => errors.push(String(e)));
      await page.goto(BASE_URL);
      await expect(page).toHaveTitle(/四彩种个人彩票工作台/);
      await expect(page.locator('#ledger-tbody tr').first()).toBeVisible();
      await expect(page.locator('#pnl-chart, #pnl-empty').first()).toBeVisible();
      await expect(page.locator('#stat-cost')).toBeVisible();
      // 主题切换
      await page.click('#btn-theme');
      await expect(page.locator('html')).toHaveAttribute('data-theme', /dark|light/);
      // 搜索不报错
      await page.fill('#ledger-search', '2026147');
      await expect(page.locator('#ledger-count')).toContainText('条');
      // 无横向溢出
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  });
}
