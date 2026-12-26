# UIUX Portal Workspace Rules

## 1. 组件开发与修改前置规范（Mandatory: Modern Web Guidance First）

在本项目中**新增、修改、重构或审查**任何前端 UI 组件（`src/components/`、`src/layout/`、`src/context/`、`src/pages/`、`src/showcase/`）以及 HTML/CSS 样式（`index.html`、`src/index.css`）**之前**，**必须先参考 `modern-web-guidance`**：

1. **激活并检索规范**：先读取项目级插件技能 `.agents/plugins/modern-web-guidance/skills/modern-web-guidance/SKILL.md`，针对当前涉及的 UI 原语或 Web 平台能力执行检索（2～5 个英文动词+名词短语，不含框架名）：
   ```bash
   npx -y modern-web-guidance@latest search "<capability query>"
   ```
2. **拉取并阅读完整指南**：对命中的 `id` 拉取完整最佳实践文档并全文阅读（若输出写入临时文件，必须用文件读取工具完整读完）：
   ```bash
   npx -y modern-web-guidance@latest retrieve "<guide-id>"
   ```
3. **遵循现代原生方案与兼容回退**：
   - 优先采用指南推荐的现代原生 Web 平台能力（如 `<dialog>` Top Layer、`popover`、CSS Anchor Positioning、`field-sizing: content`、`:user-invalid`、`overscroll-behavior`、`scrollbar-color`、`<progress>`、相对单位 `rem`、`text-wrap: balance/pretty` 等），避免手写过时的 DOM hack 或盲目引入重型第三方 UI 依赖。
   - 严格落实指南要求的无障碍契约（焦点管理、`aria-*`、`prefers-reduced-motion`、`forced-colors`）以及非 Widely Available 特性的渐进增强 / 特性检测回退（Fallback）。
   - 适配本项目的 **React 19 + TypeScript 5.7 + Tailwind CSS v4** 技术栈（新原生 HTML 属性使用类型安全扩展传递，`:root` / `@starting-style` / `@property` 保持顶层声明）。

## 2. 企业级浅色唯一固定色彩标准（Mandatory: Apple Silver-White + `#007AFF` Digital Sky Blue · Zero Numbered Shades）

本项目定位为**企业级后台与互联网产品统一 Look & Feel 标准**，采用 **Apple HIG 纯净无偏色银白底色 + 数码亮天蓝焦点色**，**在 `src/index.css` 的 `@theme` 中已通过 `--color-*: initial;` 彻底移除所有 `25～950` 数字色阶**（如 `gray-500`、`brand-100`、`blue-500` 均已物理禁用），开发与 AI 必须严格按场景使用唯一固定角色类名，**严禁自行挑选深浅或硬编码随机十六进制颜色**：

1. **背景表面（Apple 纯银白三层表面，严禁给大容器染红/绿/黄状态色）**：
   - 页面大背景：`bg-canvas`（`#F5F5F7` 纯净浅银白画布，无灰霾偏色）
   - 卡片 / 弹窗 / 侧边栏 / 输入框底：`bg-surface`（`#FFFFFF`）
   - 表头 / 代码块 / 菜单悬停 / 弱区分底：`bg-surface-muted`（`#F2F2F7`，次级加深仅限 `bg-surface-emphasis` `#E5E5EA`）
2. **文字与图标（Apple 无偏色曜石炭灰，仅 3 档可读字 + 1 个占位色，去死黑化）**：
   - 标题与主要字段：`text-ink`（`#1D1D1F` 苹果曜石深灰，封顶不用 `#000`）
   - 常规正文与标签：`text-ink-secondary`（`#424245`）
   - 辅助小字 / 表头列名 / 时间：`text-ink-muted`（`#6E6E73`，对比度 `≥ 4.70:1`）
   - 仅限输入框占位符与纯装饰图标：`placeholder:text-ink-placeholder` / `text-ink-placeholder`（`#8E8E93`，严禁用于正文阅读）
3. **结构描边与遮罩（仅 3 条 1px 精细银灰线 + 1 个轻透遮罩）**：
   - 内部分割细线：`border-line-subtle`（`#F2F2F7`）
   - 所有卡片 / 弹窗 / 表格 / 穿梭框外框：`border-line`（`#E5E5EA`）
   - 输入框与轮廓按钮描边：`border-line-strong`（`#D1D1D6`）
   - 弹窗与抽屉雾化遮罩：`bg-overlay` / `backdrop:bg-overlay`（`rgba(29, 29, 31, 0.22)` 轻透遮罩）
4. **品牌主色（7% 唯一焦点）与状态色（≤ 3% 固定柔底配方）**：
   - **单一主色焦点（数码亮天蓝 `#007AFF`）**：`R=0` 零紫零灰浊纯数码蓝；同一视图区域最多 **1 个**实心主按钮（`bg-brand text-white font-semibold hover:bg-brand-hover`，**实心主按钮与实心危险按钮白字必须固定搭配 `font-semibold` 600 半粗体**）；其余所有选中态、菜单激活、胶囊与 Info 提示统一固定为三件套：`bg-brand-soft border-brand-border text-brand-ink`（`#EBF5FF` / `#BFE0FF` / `#0062CC`，对比度 `5.41:1 ≥ 4.5:1`；输入框聚焦边固定 `focus:border-brand-focus` `#66B2FF`）。
   - **三种状态反馈**：业务层优先直接调用 `<Badge>`、`<DataButton>`（均提供 `primary | neutral | success | warning | error` 五种固定语义色）、`<DataBadge>`（固定单一柔蓝交互胶囊模式，专用于多对多关联计数如 `N 个接口` / `N 个角色`，点击拉起 `<Modal>` + `<Transfer>` 双栏穿梭框弹窗）以及全局 `useToast()`（全站不设行内 Alert 横幅，统一用 Toast 反馈）；若自定义状态块，每种状态仅允许唯一固定三件套 `bg-{success|warning|danger}-soft` + `border-{success|warning|danger}-border` + `text-{success|warning|danger}-ink`。
   - **原生浅色锁定**：始终保持 `:root { color-scheme: light; accent-color: var(--color-brand); }`。

## 3. 企业级唯一固定字体与排版标准（Mandatory: Apple System Font Stack · 7 Fixed Type Tokens）

本项目在 `src/index.css` 中已通过 `--font-*: initial;` 与 `--text-*: initial;` **物理锁定字体栈与语义字阶**，开发与 AI 必须严格遵循以下规范，**严禁引入外部 WebFont 网络阻塞、严禁使用已移除的 `text-xs/sm/lg/2xl` 等默认字号或手写 `text-[13px]` 任意像素值**：

1. **双原生瞬时渲染字体栈（仅 2 个类名）**：
   - 界面与正文默认字体：`font-sans`（Apple `-apple-system / SF Pro Text / SF Pro Display` + 中文 `PingFang SC` + Windows `Microsoft YaHei UI / Segoe UI` 原生高清栈，零 FOUT 闪烁）。
   - 代码 / Token / ID / 等宽数值：`font-mono`（`SF Mono / Menlo / Consolas` 等宽栈）；表格金额、进度百分比、计数器列必须叠加 `tabular-nums` 保持纵向对齐不抖动。
2. **7 档唯一场景语义字阶（全 `rem` 相对单位 + 无单位行高 + 光学负字距，底线 `12px`）**：
   - 徽标 / 表格操作按钮 / 快捷键 / 辅助时间戳与 hint：`text-caption`（`0.75rem` / `12px`，行高 `1.4`，**严禁出现 `< 12px` 字号**）
   - 表格表头与单元格 / 表单标签 / 侧边栏导航：`text-body-sm`（`0.8125rem` / `13px`，行高 `1.5`）
   - 全站默认正文 / 输入框文本 / 标准按钮 / 菜单项：`text-body`（`0.875rem` / `14px`，行高 `1.55`）
   - 卡片标题 / 弹窗标题 / 分组小标题：`text-title-card`（`0.9375rem` / `15px`，行高 `1.4`，字距 `-0.008em`）
   - 区块标题 / 模块主标题：`text-title-section`（`1.0625rem` / `17px`，行高 `1.35`，字距 `-0.012em`）
   - 页面主标题 (`h1`)：`text-title-page`（`1.375rem` / `22px`，行高 `1.28`，字距 `-0.016em`）
   - 登录页 / 概览页视觉大标题或核心 KPI 数字：`text-display`（`1.75rem` / `28px`，行高 `1.22`，字距 `-0.022em`）
3. **三档克制字重（封顶 `600`，严禁 `font-bold` 700+）**：
   - `font-normal`（`400`）：常规正文、描述段落、输入框值、表格普通列
   - `font-medium`（`500`）：表单 Label、导航菜单、次级按钮、徽标、表头列名
   - `font-semibold`（`600`）：各级标题 (`h1`–`h4`)、实心主按钮/危险按钮白字、关键数值强调（**禁止使用 `font-bold` / `font-extrabold`，避免中文苹方/雅黑笔画粘连发黑**）
4. **现代排版与系统缩放契约**：
   - 保持 `index.html` 的 `<meta name="text-scale" content="scale" />` 以及全局 `h1..h4 { text-wrap: balance }`、`p { text-wrap: pretty; overflow-wrap: break-word }`。
   - 含文字的按钮、输入框、标签容器优先使用 `min-h-*` + 内边距而非写死固定高度，确保系统字体放大至 `200%` 时不裁切文字。

## 4. 企业级单一无分歧组件标准（Mandatory: Opinionated Single Standard · Minimal Options）

本项目定位为**强约束（Opinionated）的企业级统一 UI 组件库**，追求极简一致而非无限多变体定制：

1. **拒绝冗余尺寸、图标插槽与多余分支**：除非存在明确的跨场景结构差异（如常规按钮 `<Button>` 固定 `36px` 仅限 `primary | outline | danger` 三态无图标插槽，数据行操作用五色 `<DataButton>`，静态徽标 `<Badge>` 仅保留 `light | outline` 五色无尺寸/图标分支，交互胶囊 `<DataBadge>` 固定单一模式用于点击拉起穿梭框关联弹窗，分页 `<Pagination>` 仅保留精简翻页，`<Modal>` 专职固定三段式新建/编辑表单与双栏穿梭框弹窗，消息通知与二次确认/倒计时确认统一由模态阻断背景的 `useToast()` `showToast / confirmToast` 承载且不设 `Alert` 或 `ConfirmModal`），**严禁为让组件“包罗万象”而堆砌多余的 `size`、`startIcon/endIcon` 或开关属性**，保持组件源码极简干净、全团队 UI 绝对统一。
2. **封闭样式逃生口（不暴露 `className` / `style`）**：`src/components/` 下的所有标准组件统一通过 `Omit<..., "className" | "style">` 封闭外部样式覆盖（也不依赖 `clsx` / `tailwind-merge`），确保业务层无法篡改组件的颜色、圆角、字号与内边距；必要的排版诉求（如表格列对齐 `TableCell align="right"`、输入框密码显隐、父容器宽度伸缩）统一由组件固定语义属性或外层布局容器承载。
3. **展示页分卡与折叠手风琴 Props 契约**：`*Showcase.tsx` 中，同一组件形态的常规态与禁用态聚合在同一张 `DemoCard` 内直观对比；若同页包含多个不同子组件或功能形态（如 `Button` 与 `DataButton`、`Badge` 与 `DataBadge`、表格的普通/可勾选/可展开子表、`ChoiceInput` 的复选/单选/开关、`Select` 的单选/多选、`Toast` 的 `showToast` 与 `confirmToast`），**必须拆分为独立的 `DemoCard`**，并将各自对应的 `PropsTable` 紧贴放置在所属 `DemoCard` 正下方（`PropsTable` 默认折叠收起，且同页存在多个 `PropsTable` 时固定采用手风琴单开互斥展开）。

## 5. 企业级左侧导航菜单与页面壳层布局标准（Mandatory: Sidebar & Page Shell Standard）

所有企业级管理端与互联网工作台产品的左侧导航与外层页面壳层必须严格遵循以下固定契约，**禁止各项目自行拼装平铺长列表菜单、多开折叠树、大于两级的深层嵌套菜单，或重复堆砌页内大标题与超宽页面留白**：

1. **两级结构上限、图标层级与精炼命名**：
   - 仅允许 **一级直达项**（`path`，如“控制台”）与 **一级折叠分组 + 二级子项**（`subItems`），严禁出现三级及以上子菜单。
   - **双级左侧图标、无竖向引导线**：一级菜单配备 `18×18` 线性 SVG 图标（`20×20` 槽位）；二级子菜单统一采用 `pl-4` 左缩进并配备 `16×16` 线性 SVG 图标（`16×16` 槽位，**不绘制左侧竖向树线**），所有菜单装饰图标容器统一标记 `aria-hidden="true"`。
   - **纯中文精炼命名**：业务系统菜单名称统一为 **2～4 个纯中文字符**（如“控制台”、“智能体”、“录音管理”、“角色管理”），不拼接英文括号后缀，不堆砌数字角标或“New/Hot”装饰徽标。
2. **手风琴单开折叠契约（Single-Open Accordion）**：
   - 同一时刻**最多展开 1 个**一级分组（`openGroupId`）；点击展开新分组时自动收起上一个分组；点击任意一级直达项时自动收起全部分组；路由切换时自动定位并展开匹配分组。
   - 分组折叠触发器必须使用原生 `<button type="button" aria-expanded={...} aria-controls={...}>`，严禁使用 `<details>/<summary>` 充当导航菜单。
3. **紧凑双态宽度、56px 顶栏唯一页面标题与流式紧凑页面边距**：
   - **桌面端（`≥ 1024px`）**：常驻展开宽度固定 **`220px`**（`w-[220px]`），折叠图标窄栏固定 **`72px`**（`w-[72px]`）；窄栏态下鼠标移入临时展开至 `220px`（`isHovered`），主内容区通过 `lg:ml-[220px]` / `lg:ml-[72px]` 同步平滑过渡（遵循 `motion-reduce:transition-none`）。
   - **56px 顶栏对齐与唯一页面标题**：侧栏顶部品牌区与右侧全局顶栏 `AppHeader` 高度统一锁定 **`56px`**（`h-14`）并共用 `border-b border-line`；**当前页面标题统一由顶栏左侧唯一 `<h1>`（`text-title-card font-semibold text-ink`）承载，页面主内容区 `<main>` 内严禁再重复渲染独立的 Page Title 横幅**，让首屏直接呈现核心业务卡片与数据表格。
   - **紧凑流式页面边距（无窄版居中留白）**：`<main>` 主内容区统一采用流式全宽 **`w-full px-3.5 sm:px-4 lg:px-5 py-4`**（与 `AppHeader` 左右内边距严丝合缝对齐），**禁止给工作台主内容区添加 `max-w-* mx-auto` 或 `lg:px-8` 等造成左右大片空白的容器限制**。
   - **移动端（`< 1024px`）**：自动切换为 `h-svh` 模态抽屉（`role="dialog"`、`aria-modal="true"`），打开时主内容区标记 `inert` 阻断背景焦点穿透，支持遮罩点击与 `Escape` 关闭并将焦点归还触发按钮。
4. **唯一激活焦点视觉与无障碍契约**：
   - 当前激活路由项必须声明 `aria-current="page"`，统一采用 `bg-brand-soft text-brand-ink font-semibold ring-1 ring-inset ring-brand-border`（背景色 + 600 字重 + 1px 内描边三重区分，不单靠颜色表达状态）。
   - 当激活项位于二级子菜单时：**展开态**下父级分组仅高亮文字与图标为 `text-brand-ink font-semibold`，将柔蓝胶囊留给具体激活子项以保持焦点唯一；**窄栏折叠态（`72px`）或父组被手动收起**时，柔蓝胶囊自动上浮至父级按钮，确保当前位置始终可见。

## 6. 组件交付与校验清单

- 通用组件统一在 `src/components/index.ts` 导出；新增或变更组件 API 时同步更新 `src/pages/components/` 下对应的 `*Showcase.tsx`（含交互演示、示例代码与 `PropsTable`），新组件或基础规范页需在 `src/config/siteConfig.ts` 与 `src/App.tsx` 完成菜单和路由登记。
- 每次修改完成后执行 `npm run build && npm run build:lib`，确保展示站与 npm 组件库类型检查及生产构建均零报错。

## 7. 多人协作 Git 同步与发版前确认规范（Mandatory: Pull Before Edit · Confirm Version Before Push）

本项目为多人协作开源仓库，GitHub 默认分支为 `dev`，发布分支为 `main`；合并/推送到 `main` 分支后，GitHub Actions 会自动将 `main` 同步至 Gitee 镜像仓库，且若 `package.json` 版本号有变化将自动发布到 npmjs.com（`@jackyaiwu/admin-portal`）：

1. **修改代码前先检查并拉取远程更新**：每次开始修改本项目代码之前，必须先执行 `git fetch origin` 检查 GitHub 远程是否有其他开发者的新提交；如有更新，先执行 `git pull` 同步到本地最新代码后再开始改动。
2. **推送前必须确认是否递增版本号**：每次准备执行 `git push` 之前，必须先向用户确认目标分支以及本次推送是否需要更新 `package.json` 中的 `version`（例如 `patch` / `minor` / `major` 触发自动发包到 npmjs，或保持版本号不变仅同步代码），待用户确认后再执行推送。
