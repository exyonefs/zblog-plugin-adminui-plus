# AdminUI Plus

基于 AdminUI 2.1 的 Z-BlogPHP 响应式后台界面：**样式完全复刻原版**，交互层以 TypeScript 重写并修复原版缺陷。

## 作者与致谢（严格区分）

| 角色 | 作者 | 说明 | 主页 |
| --- | --- | --- | --- |
| **原作者** | **随然** | AdminUI 2.1 的全部样式（custom.css / logo）与交互逻辑（custom.js / nav.js）均出自其手，本插件的核心价值来源 | https://ranzt.com/ |
| **升级作者（二次开发）** | **exyone** | 工程化重写：安全 PHP 内核、Vite/PostCSS/Stylelint 构建链、样式无损拆分与令牌化、TypeScript 重写与缺陷修复、插件后台首页 | https://blog.exyon.ee/ |

原插件：https://ranzt.com/zblog-chajian/AdminUI.html

## 基本信息

| 项目 | 内容 |
| --- | --- |
| 插件 ID | `exyone_adminui_plus` |
| 名称 | AdminUI Plus 响应式后台 |
| 版本 | 1.3.0 |
| 升级作者 | exyone（exyone.dev@icloud.com） |
| 原作者 | 随然（AdminUI 2.1） |
| 价格 | 免费（0） |
| PHP 版本 | 7.4 |
| 发布日期 | 2026-12-09 |
| 最后修改 | 2026-12-18 |
| 入口文件 | `main.php`（包含 `ui/dashboard.php`） |
| 级别 | 1 |
| 冲突插件 | `AdminColor`、`exyone_adminfixedbar`（后者功能已合并，勿同时启用） |

## 样式复刻说明

以"完美还原原版样式"为最高宗旨：

- `src/styles/adminui/`：随然的 `custom.css` 无损拆分为 15 个域文件（编辑器 / 基础覆写 / 页头 / 侧栏 / 首页 / 表格 / 提示 / 分页导航 / 表单 / 主题 / 组件 / 应用中心 / jQuery UI / 杂项 / 响应式），拆分保持原规则顺序，层叠结果与原版完全一致。
- `src/styles/tokens.css`：设计令牌层。原版散落的硬编码值（主色 `#3d69aa`、卡片阴影、圆角、页头高度等 139 处）改写为 `var()` 引用，**计算值不变**；调整主题色 / 圆角只需改一处。
- `src/styles/fixed-mobile-header.css`：原版可选样式，原版默认未启用，此处同样保持注释状态。
- 注入顺序不变：仍通过 `Filter_Plugin_Admin_Header` 在官方后台样式之后输出，覆盖 `admin2.css` 的行为与原版一致。
- viewport 与原版相同：`width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no`。
- 构建期由 `postcss-preset-env`（按 `.browserslistrc`）自动补前缀（如 `-webkit-backdrop-filter`），兼容性优于原版。
- 在不影响任何计算样式的前提下清理了旧代码：删除空规则、浏览器本就忽略的非法声明、失效的死注释块与重复的选择器。

## 交互层：TypeScript 重写与缺陷修复

`src/lib/admin-tweaks.ts`（原随然的 `custom.js`）、`src/lib/mobile-nav.ts`（原 `nav.js`）与 `src/lib/fixed-bar.ts`（1.3.0 合并自 AdminFixedBar）重写，交互行为与原版一致，修复了以下原版缺陷：

| # | 原版缺陷 | 修复 |
| --- | --- | --- |
| 1 | 所有 DOM 查询假定节点存在，任一缺失即抛错并中断其后的全部逻辑 | 全部判空防护 |
| 2 | 顶部菜单逐节点绑定，后台重新渲染后绑定失效 | `document` 级事件委托 |
| 3 | 无 id 的菜单项也会把空字符串写入 localStorage，污染记忆 | 仅非空 id 写入 |
| 4 | localStorage 被禁用（隐私模式）时抛异常中断脚本 | `storage.ts` 安全封装，静默降级 |
| 5 | `updateUserModule` 内有一段无效的死代码循环 | 移除 |
| 6 | `scroll` 监听未标记 `passive`，滚动性能差 | `passive: true` |
| 7 | 只在页面加载瞬间判断一次窗口宽度：桌面打开后旋转 / 缩放到移动端，菜单按钮永不出现；反之移动端残留遮罩与锁定滚动 | `matchMedia` 变更监听，进入移动端幂等初始化、离开时完整清理 |
| 8 | 重复执行会重复注入图标按钮 | 初始化幂等 |

## 1.3.0 合并与修复说明

- **合并 AdminFixedBar 1.0.0**：原插件的后台顶栏固定、桌面端侧栏固定与 `.main` 占位补偿，移植为 `src/lib/fixed-bar.ts` + `src/styles/fixed-bar.css`，随本插件默认启用，不再需要单独安装旧插件。
- **移动端侧栏修复 JS 默认启用**：`mobile-nav.ts` 的 `runMobileNav()` 一直在 `main.ts` 中默认调用；1.3.0 进一步让固定栏在 ≤992px 只固定顶栏、不固定侧栏，侧栏完全交给移动端抽屉菜单接管，避免两套逻辑互相覆盖。
- **分页选中标签宽度统一**：Z-BlogPHP 当前页是 `<span>`、其余页码是 `<a>`，原样式只给 `<a>` 设了 40×40，导致选中标签宽度随数字位数与官方 padding 漂移；现通过 `#divMain .pagebar > span` 补齐同尺寸（不影响应用中心嵌套 span）。

## 前端工具链（渐进式升级基座）

运行时形态不变：仍是 1 CSS + 1 JS、零框架、零 CDN。所有升级都在构建期发生：

| 工具 | 用途 |
| --- | --- |
| Vite 6 | 构建，单产物输出 |
| postcss-preset-env + browserslist | 写现代 CSS，编译兼容 + 自动前缀 |
| CSS 自定义属性 | 设计令牌（tokens.css） |
| Stylelint + stylelint-config-standard | 新代码严格、旧覆写文件白名单放宽；新增 `!important` 会告警 |
| TypeScript（strict） | 脚本类型检查与重写（`npm run typecheck`） |

## 说明

插件通过 `Filter_Plugin_Admin_Header` 向后台 `<head>` 注入构建产物，不修改 Z-BlogPHP 系统文件：

- 运行时只加载 `dist/exyone-adminui-plus.css` 与 `dist/exyone-adminui-plus.js` 两个文件，无外部 CDN、无字体依赖。
- PHP 侧为安全内核（exyone 重写）：`core/` 统一处理路径、资源版本（按文件修改时间）、钩子注册与后台页壳，卸载无数据库残留。
- 插件后台首页展示原作者与升级作者信息（`ui/dashboard.php`）。

## 目录结构

```text
exyone_adminui_plus/
├─ src/                     # 前端源码
│  ├─ lib/                  # admin-tweaks / mobile-nav / fixed-bar / storage（TypeScript）
│  ├─ img/logo.svg          # 原版 logo（© 随然，构建时内联）
│  ├─ styles/
│  │  ├─ tokens.css         # 设计令牌（139 处硬编码值的收敛）
│  │  ├─ adminui/01~15.css  # 原版 custom.css 无损拆分
│  │  ├─ fixed-bar.css      # 合并自 AdminFixedBar 的固定栏样式
│  │  └─ index.css          # 样式入口（按原顺序引入）
│  ├─ env.d.ts
│  └─ main.ts               # 入口
├─ dist/                    # 前端构建产物（插件运行时加载，已提交）
├─ core/                    # PHP 安全内核（路径、资源、钩子、后台壳）
├─ ui/dashboard.php         # 插件后台首页
├─ dev/                     # 本地预览（harness.html + 真实后台 admin2.css）
├─ build/
│  ├─ release.mjs           # 生成可安装目录 release/exyone_adminui_plus/
│  └─ check-dist.mjs        # 产物完整性校验
├─ postcss.config.js / .browserslistrc / .stylelintrc.json / tsconfig.json
├─ main.php / include.php / bootstrap.php / plugin.xml / logo.png
└─ package.json / package-lock.json   # 仅开发期使用
```

## 构建

需要 Node.js 18+：

```bash
npm install          # 按锁文件一次性安装全部开发依赖
npm run build        # 输出 dist/exyone-adminui-plus.css 与 dist/exyone-adminui-plus.js
npm run release      # 额外生成 release/exyone_adminui_plus/ 安装目录
npm run typecheck    # TypeScript 检查
npm run lint:css     # Stylelint 检查
node build/check-dist.mjs  # 产物完整性校验
```

本地预览：

```bash
npm run dev
# 打开 http://localhost:5173/dev/harness.html
```

## 兼容性

- Z-BlogPHP 1.7+，PHP 7.4 及以上。
- 与 `AdminColor` 冲突（两者都修改后台配色），请勿同时启用。
- 1.3.0 已合并 `exyone_adminfixedbar` 的固定栏功能，两者同时启用会重复注入固定栏逻辑，请勿同时启用（插件元数据已声明冲突）。
- 采用官方后台 DOM 覆写，官方后台结构调整后可能需要同步更新选择器。

## 渐进式升级路线

1. **阶段 0**：原版 CSS/JS 原样迁移 ✅
2. **阶段 1**：postcss-preset-env 管线 + 无损拆分 + 令牌化 ✅
3. **阶段 2**：CSS 质量清理 + TS 重写与缺陷修复 ✅
4. **阶段 3**：全面署名规范（原作者 随然 / 升级作者 exyone 贯穿全部文件）✅
5. **阶段 4**：`@layer` 分层与逐块去除 `!important`（需先建立截图基线做像素对比）⏳
6. **阶段 5**：新增交互改用原生 Web Components / `<dialog>` 封装 ⏳

## 许可与致谢

- 原版 AdminUI 2.1 由**随然**开发并免费发布，本插件的样式与交互行为完全来源于该作品，向原作者致谢。
- 工程化升级部分由**exyone**完成。使用或二次分发请保留两位作者的署名。
