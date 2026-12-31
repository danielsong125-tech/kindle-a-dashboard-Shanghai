# Kindle A 版看板（云端 PNG）

把 A 版看板（时钟、上海天气、5 日预报、农历节气月历、水瓶座·属牛今日运势）由 GitHub Actions 每半小时在云端渲染为 PNG 并发布到 GitHub Pages，**无需一直开着电脑**。

同时提供两种尺寸：

- `screen.png`：1448×1072 横版，供 KOReader + DayPane 插件使用
- `screen-k4.png`：600×800 竖版灰度（时钟区留白，由 K4 本地 FBInk 叠加实时时钟），供 Kindle 4 的 `kindle-calendar` 守护进程使用

## 图源地址

横版（KOReader / DayPane）：
`https://danielsong125-tech.github.io/kindle-a-dashboard-Shanghai/screen.png`

K4 竖版（kindle-calendar 守护进程，经 HTTP 图片代理拉取）：
`http://wsrv.nl/?url=danielsong125-tech.github.io/kindle-a-dashboard-Shanghai/screen-k4.png&output=png`

状态页：`https://danielsong125-tech.github.io/kindle-a-dashboard-Shanghai/`
机器状态：`https://danielsong125-tech.github.io/kindle-a-dashboard-Shanghai/status.json`

## Kindle 4 端设置（方案 B）

1. 将 `k4-daily-calendar.sh` 覆盖到 Kindle 的 `kindle-calendar/daily-calendar.sh`（源目录 `documents/kindle-calendar-assets/daily-calendar.sh` 同步覆盖）。
2. 将 `k4-fetch.py` 放到 `kindle-calendar/k4-fetch.py`，`screen-k4.png` 放到 `kindle-calendar/state/screen-k4.png`。
3. 守护进程每 10 秒自检脚本变化并自动热重载；每 60 秒用 FBInk 全屏绘制 `screen-k4.png` 并叠加实时时钟；每 30 分钟通过 Python 2.6 + HTTP 图片代理拉取最新云端 PNG（失败则用本地缓存）。
4. 日志在 `kindle-calendar/calendar.log`，搜索 `k4-fetch:` 与 `rendered A-board:`。

## Kindle / KOReader 端设置（横版）

1. 将 DayPane 插件目录 `KindleDash.koplugin` 拷到 Kindle 的 `koreader/plugins/`。
2. 重启 KOReader → 工具 → **DayPane** → **设置云端图地址**，填入上面的横版 `screen.png` 完整 URL。
3. **刷新看板**，看板打开时常驻横屏，每整点/半点自动刷新。

## 页面模板说明

`kindle-dashboard.template.html`（横版）与 `k4-dashboard.template.html`（K4 竖版）都是 A 版 ES5 兼容模板（农历数据留空）；工作流用 `tools/gen_lunar.js` 注入 2020–2040 农历节气数据后生成最终页面。

## 调整屏幕尺寸

编辑 `.github/workflows/render.yml` 顶部的 `WIDTH` / `HEIGHT`（默认 1448×1072，对应 Kindle Paperwhite 横屏）：

- PW3 / PW4 / PW5：`1448` × `1072`
- PW11 / 12 代：`1648` × `1236`
- Oasis 2 / 3：`1680` × `1264`

## 手动重渲染

GitHub 仓库 → Actions → **Render Kindle Dashboard** → **Run workflow**。
