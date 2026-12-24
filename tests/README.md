# 回归测试（Playwright）

手机（390×844）+ 桌面（1280×800）视口冒烟：页面打开、标题、台账行、盈亏图表容器、主题切换、台账搜索、无横向溢出、无 JS 报错。

本地运行：

```bash
npm install
npx playwright install chromium
npm test                                   # 默认测线上 GitHub Pages
BASE_URL=file://$PWD/index.html npm test   # 测本地文件
```

Playwright 只用于测试，不进入页面运行时。
