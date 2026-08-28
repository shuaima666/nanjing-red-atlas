# 南京红色坐标数字地图

“寻根铸魂 · 图纪巨变——南京师范大学暑期社会实践数字成果”静态网站。项目以数字资料研究、结构化建模、来源核验、空间可视化、数字资源分析和数字活化为核心，不是旅游导航网站。

## 项目状态

- 正式访问地址：[https://shuaima666.github.io/nanjing-red-atlas/](https://shuaima666.github.io/nanjing-red-atlas/)
- 版本：v1.0 / Release Candidate
- 正式数据：8 个南京红色坐标
- 已核验资料来源：12 条
- 历史事件：11 条
- 已核验数字资源：28 项
- 结构化数据记录：59 条
- FieldRecord：当前 0 条
- 数据最后核验：2026-08-28

FieldRecord 为可选增强数据，不影响数字研究基础层独立运行。当前数字档案不代表团队已经实地到访。

## 技术栈与构建

React、TypeScript（strict）、Vite、Tailwind CSS、Leaflet / React-Leaflet、Recharts、Lucide React、Vitest。

```bash
npm install
npm run dev
npm run lint
npm run test
npm run build
```

生产文件输出至 `dist/`，不依赖开发服务器，可部署到学校静态服务器、GitHub Pages、Cloudflare Pages 或 Vercel。部署到子路径时需同步配置 Vite `base`。

部署准备阶段已通过调整 CSS `@import` 顺序消除原有的 Tailwind 压缩提示；未更换 CSS 工具链。

## 数据与来源原则

- 历史摘要和事件必须关联可访问的来源记录；每个正式点位至少包含一条 Level A 来源。
- 不得编造日期、采访、现场记录、照片、调研结果或历史事实；未知信息保持明确的 UNKNOWN 状态。
- `DigitalResource.sourceUrl` 是核验服务状态的证据，`resourceUrl` 才是数字资源的直接入口。
- UNKNOWN 表示尚无充分证据判断，不等同于 NOT FOUND，也不会作为零分参与数字传播指数。

## 坐标精度原则

Leaflet / OpenStreetMap 最终统一使用 WGS84。每个 production 点位必须声明空间精度和坐标来源 URL：

- `building`：建筑定位
- `site-centroid`：场址中心定位
- `locality-centroid`：区域中心近似定位
- `historic-address-approx`：历史地址近似定位

GCJ-02 等来源坐标转换为 WGS84 时必须保留原坐标系统、原始经纬度及转换方法。近似定位不得显示为精确坐标。

## Digital Presence 算法

- VERIFIED：存在可核验的数字服务证据。
- UNKNOWN：证据不足，不进入传播指数分母。
- 数字传播指数：`VERIFIED ÷ (VERIFIED + NOT FOUND)`。
- Source Coverage：`已确认状态数量 ÷ 8 类数字资源`。
- 只有 Source Coverage ≥ 50% 的点位参与比较性观察。
- SITE SERVICE 与 PLATFORM SERVICE 均可计为已核验服务，但在界面中分别标注。

## 成果成熟度算法

- DIGITAL MAP：已核验点位达到 8 个时 READY。
- STRUCTURED DATASET：8 个点位且每个点位至少有一条 Level A 来源时 READY。
- DIGITAL PRESENCE ANALYSIS：至少 5 个点位 Source Coverage ≥ 50% 时 READY。
- HISTORICAL TIMELINE：至少 8 条具有合法来源的 red-history 事件时 READY。
- THEMATIC ROUTES：至少 2 条、每条至少包含 2 个正式点位时 READY。

FieldRecord 只能增加 FIELD ENHANCED 标识，不能替代数字研究成熟度判断。

## 二维码与部署

正式发布二维码编码地址为 `https://shuaima666.github.io/nanjing-red-atlas/`。重新生成时运行：

```bash
npm run qr -- https://shuaima666.github.io/nanjing-red-atlas/
```

脚本生成 `public/qr/nanjing-red-atlas.png`。发布二维码只编码上述正式 HTTPS 地址，不得使用 localhost 或其他临时地址。

## GitHub Pages 发布

1. 在 GitHub 创建 repository，不要勾选自动生成 README 或其他初始化文件。
2. 将本项目代码推送至 `main` 分支。
3. 打开仓库 **Settings → Pages**。
4. 在 **Build and deployment** 中将 **Source** 设置为 **GitHub Actions**。
5. 再次 push `main`，或在 **Actions → Deploy GitHub Pages** 中手动运行 workflow。
6. 等待 build 与 deploy 两个任务完成。
7. 回到 Pages 设置页查看正式 HTTPS URL。

Vite 项目由 GitHub Actions 自动执行检查、构建 `dist/` 并通过官方 Pages Actions 发布。workflow 会从 `GITHUB_REPOSITORY` 自动提取仓库名：普通项目仓库使用 `/<repository>/` 作为 `BASE_PATH`，`<username>.github.io` 用户主页仓库使用 `/`。因此无需在代码中维护用户名或仓库名。

正式 URL 在 workflow 中自动写入 `VITE_PUBLIC_SITE_URL`，用于 canonical 与 OpenGraph URL；本地未设置该变量时不会生成 localhost canonical。

## 离线备份

```bash
npm run package:offline
```

命令会先执行 production build，再生成 `release/nanjing-red-atlas-v1.0.0.zip`。离线包不包含源码缓存、Git 目录或 `node_modules`。网站自身数据内容可从静态构建加载，但 OpenStreetMap 底图、外部来源链接和在线数字资源仍需要网络连接。

## 版权与引用

历史资料、场馆信息和数字资源依据政府部门、纪念场馆及权威公共平台公开内容进行非商业性结构化整理。原始资料版权归原权利人所有；引用本项目时应同时保留对应来源链接和核验日期，并以发布机构最新信息为准。

## 成果截图建议

成果截图与答辩演示建议使用无插件浏览器窗口或独立浏览器 Profile，以避免浏览器插件浮层进入成果画面。建议最终人工复核 390×844、768×1024、1366×768、1920×1080，以及 100% 和 125% 缩放状态。

## v1.1 candidate

- 中共南京地方执行委员会机关驻地遗址（居安里20号）
- `coordinatePrecision: historic-address-approx`
- 原建筑已拆除，后续完成历史地址空间核验后再加入 production dataset。
