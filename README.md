# Kindle 横版看板 · A 版（云端 PNG）

把 `kindle-dashboard.html`（极简 A 版：时钟、上海天气、5 日预报、农历节气月历、水瓶座·属牛今日运势）由 GitHub Actions 每半小时在云端渲染为 `screen.png` 并发布到 GitHub Pages，**无需一直开着电脑**。

## 图源地址

`https://danielsong125-tech.github.io/kindle-a-dashboard-shanghai/screen.png`

状态页：`https://danielsong125-tech.github.io/kindle-a-dashboard-shanghai/`
机器状态：`https://danielsong125-tech.github.io/kindle-a-dashboard-shanghai/status.json`

## Kindle / KOReader 端设置

1. 将 DayPane 插件目录 `KindleDash.koplugin` 拷到 Kindle 的 `koreader/plugins/`。
2. 重启 KOReader → 工具 → **DayPane** → **设置云端图地址**，填入上面的 `screen.png` 完整 URL。
3. **刷新看板**，看板打开时常驻横屏，每整点/半点自动刷新。

## 页面模板说明

`kindle-dashboard.template.html` 是 A 版 ES5 兼容模板（农历数据留空）；工作流用 `tools/gen_lunar.js` 注入 2020–2040 农历节气数据后生成最终页面。

## 调整屏幕尺寸

编辑 `.github/workflows/render.yml` 顶部的 `WIDTH` / `HEIGHT`（默认 1448×1072，对应 Kindle Paperwhite 横屏）：

- PW3 / PW4 / PW5：`1448` × `1072`
- PW11 / 12 代：`1648` × `1236`
- Oasis 2 / 3：`1680` × `1264`

## 手动重渲染

GitHub 仓库 → Actions → **Render Kindle Dashboard** → **Run workflow**。
