# Jankeize 个人网站开发方案

> **项目状态**　首版已于 2026 年 12 月 13 日上线。[首版提交](https://github.com/Jankeize/Jankeize.github.io/commit/8049255) 通过了 8 项单元测试和 6 项本地浏览器测试。[GitHub Actions 构建与部署](https://github.com/Jankeize/Jankeize.github.io/actions/runs/49107160611) 成功后，桌面与手机视口下的 6 项测试在[正式网站](https://jankeize.github.io/)复测通过。

| 项目 | 约定 |
| --- | --- |
| 代码仓库 | [Jankeize/Jankeize.github.io](https://github.com/Jankeize/Jankeize.github.io) |
| 网站地址 | [https://jankeize.github.io/](https://jankeize.github.io/) |
| 开发分支 | `main`，保存网站源码、文章、资源和部署配置 |
| 发布方式 | GitHub Actions 构建并部署到 GitHub Pages，发布源已切换为 GitHub Actions |

## 1. 目标与首版范围

网站面向想了解我的经历、查看项目或阅读技术文章的访客。首页提供项目和文章两个主要入口。每个项目说明解决的问题、我的工作和实际成果，每篇文章都有可分享、可直接刷新的独立网址。

**首版上线条件**是访客能在手机和桌面浏览个人介绍、项目和文章，作者能通过提交 MDX 文件发布新文章。全文搜索、评论和复杂动效放到首次上线后评估。

网站使用静态站点生成（SSG）。GitHub Actions 在构建时把内容和 React 组件转换为 HTML、CSS 和 JavaScript，GitHub Pages 提供静态文件。首版不维护服务器、数据库或管理后台。

## 2. 技术选型

| 职责 | 选型 | 实施方式 |
| --- | --- | --- |
| 页面与路由 | React、TypeScript、Next.js App Router | 使用文件系统路由，开启严格类型检查，构建时生成页面 |
| 样式与主题 | Tailwind CSS、next-themes | 移动端优先，统一颜色、间距与排版，支持系统、浅色、深色主题 |
| 图标与组件 | Lucide React、shadcn/ui | 使用 Lucide 图标，按需引入菜单、对话框等组件 |
| 文章与代码 | MDX、@next/mdx、Shiki | 文章存入仓库，构建时渲染正文并高亮代码 |
| 项目工具 | pnpm、ESLint、Prettier | 提交锁文件，统一依赖、代码检查和格式化命令 |
| 自动化测试 | Vitest、Playwright | 分别覆盖文章数据处理和浏览器关键路径 |
| 构建与发布 | GitHub Actions、GitHub Pages | 构建产物为 `out/`，直接部署，不把产物提交到分支 |

### 按需求引入的功能

- **Motion** 用于有助于理解页面变化的过渡效果，尊重用户减少动态效果的系统设置。
- **Pagefind** 在静态导出完成后索引 `out/`，适合文章数量增加后的全文搜索。
- **Giscus** 借助 GitHub Discussions 提供评论，需要先启用 Discussions 并配置相应权限。
- **Zustand** 仅在多个组件需要共享复杂状态时考虑。首版先用 React 自带的状态管理，外部请求使用原生 `fetch`。

## 3. 页面与内容设计

| 路径 | 页面 | 主要内容 | 交付阶段 |
| --- | --- | --- | --- |
| `/` | 首页 | 个人简介、精选项目、最新文章 | 首版 |
| `/about/` | 关于我 | 经历、技术栈、联系方式和社交链接 | 首版 |
| `/projects/` | 项目展示 | 项目简介、个人贡献、技术栈、源码或演示链接 | 首版 |
| `/blog/` | 博客列表 | 标题、摘要、日期、标签，按发布日期倒序排列 | 首版 |
| `/blog/[slug]/` | 文章详情 | 正文、目录、代码高亮、复制按钮、阅读时间 | 首版 |
| `/archives/` | 归档 | 按年月浏览文章 | 首版 |
| `/tags/[tag]/` | 标签页 | 同一标签下的文章 | 后续 |
| `/links/` | 友情链接 | 站点名称、描述与外部链接 | 后续 |

全站共享导航栏、页脚和主题切换控件。为找不到的页面提供自定义 404 页面，包含返回首页和浏览文章的入口。

### 文章约定

一篇文章对应 `content/posts/` 下的一个 MDX 文件。文件名去掉扩展名后作为永久链接标识（slug），使用小写英文、数字和短横线。发布后可以改标题，尽量保持文件名不变。

例如，`content/posts/react-hooks.mdx` 对应 `/blog/react-hooks/`。使用 MDX 命名导出保存文章信息，页面模板负责显示标题，正文从二级标题开始。

```mdx
export const metadata = {
  title: "React Hooks 学习笔记",
  description: "通过计数器理解 useState 的更新机制。",
  date: "2026-12-13",
  tags: ["React", "TypeScript"],
  draft: false,
}

## 从一个计数器开始

每次点击按钮时，组件都会根据上一次的值更新计数。
```

构建时统一读取文章信息，检查必填字段、日期和重复路径。首页、列表、详情页、归档与站点地图使用同一份已发布文章清单。草稿不生成公开页面。公开仓库中的草稿源码仍然可见，敏感内容不要提交。

## 4. 项目目录结构

```text
blog/
├── .github/workflows/
│   └── deploy.yml             # 检查、构建、部署
├── content/
│   ├── posts/                 # MDX 文章
│   └── projects/              # 项目资料
├── public/
│   └── images/                # 头像、项目图和文章图片
├── src/
│   ├── app/
│   │   ├── layout.tsx         # 全局布局与元数据
│   │   ├── page.tsx           # 首页
│   │   ├── globals.css        # 全局样式与主题变量
│   │   ├── not-found.tsx      # 404 页面
│   │   ├── about/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   └── archives/page.tsx
│   ├── components/            # 按 ui、layout、home、blog 组织组件
│   ├── config/                # 站点信息与导航配置
│   ├── hooks/                 # 按需创建，存放可复用的 React Hooks
│   ├── lib/                   # 文章读取、排序、筛选和链接处理
│   ├── types/                 # 按需创建，存放共享类型
│   └── mdx-components.tsx     # MDX 元素与 React 组件映射
├── tests/                     # 单元测试和浏览器测试
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── eslint.config.mjs
├── .prettierrc
├── .gitignore
├── DEVELOPMENT_PLAN.md
└── README.md                 # 初始化时新建，记录安装、开发和部署步骤
```

## 5. 静态导出与部署

### 5.1 Next.js 配置

在 `next.config.ts` 中设置以下基础选项，接入 MDX 时再用 `@next/mdx` 包装配置。

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
```

- `pnpm build` 执行 `next build`，默认输出到 `out/`。例如 `/about/` 对应 `out/about/index.html`，访客可直接打开或刷新。
- 站点位于域名根目录，不配置仓库名作为 `basePath`。
- 文章详情等动态路由使用 `generateStaticParams()` 枚举所有要发布的路径。每次新增文章后重新构建。
- 默认图片优化依赖运行中的服务。静态部署时预先压缩图片，指定尺寸和替代文本。
- 避免依赖请求时服务端渲染、Server Actions、ISR 或需要常驻服务器的接口。浏览器专用逻辑放在客户端组件中，访问 `window` 等对象时注意构建环境。

### 5.2 GitHub Actions 工作流

将工作流放在 `.github/workflows/deploy.yml`。切换 Pages 发布源后，还需要把工作流提交到仓库并成功运行，网站才会更新。

| 触发条件 | 执行内容 | 是否更新线上站点 |
| --- | --- | --- |
| 向 `main` 提交 Pull Request | 检查、测试、构建和预览验证 | 否 |
| 推送到 `main` | 执行同样的检查，全部通过后部署 | 是 |

工作流分为两个任务。开发期间先启用构建检查，首版通过验收后再启用自动部署，避免把初始化模板发布到正式网址。

1. **构建任务**检出源码，安装与本地一致的 Node.js 和 pnpm，运行 `pnpm install --frozen-lockfile`，再依次执行代码检查、类型检查、测试和静态构建。用静态服务器预览 `out/` 并测试关键路径。正式发布时，在此任务的最后一步使用 `actions/upload-pages-artifact` 上传 `out/`。
2. **部署任务**依赖构建任务，仅允许通过检查的 `main` 推送触发。使用 `actions/deploy-pages` 发布已上传的产物。部署环境使用 `github-pages`，授予部署任务 `pages: write` 与 `id-token: write` 权限。

将 `node_modules/`、`.next/` 和 `out/` 加入 `.gitignore`，提交 `pnpm-lock.yaml`。

## 6. 开发里程碑与验收

### 第一阶段 · 工程基础

- [x] 在 `main` 初始化 Next.js、React、TypeScript、App Router 和 Tailwind CSS，保留 `DEVELOPMENT_PLAN.md`。若初始化工具要求空目录，先在临时目录生成模板，再合入项目。
- [x] 初始化时新建 `README.md`，记录依赖安装、本地开发和部署步骤。
- [x] 统一 Node.js 与 pnpm 版本，配置 ESLint、Prettier、类型检查、测试脚本和静态导出。
- [x] 建立全局布局、响应式导航、主题切换和 404 页面。先启用 CI 检查。

**验收**　全新检出后可用锁文件安装依赖，本地开发服务正常。生产构建生成 `out/index.html` 和 `out/404.html`，CI 检查通过。

### 第二阶段 · 个人展示

- [x] 完成首页、关于我和项目展示，集中管理站点信息与社交链接。
- [x] 补齐真实内容与图片，测试手机、桌面、键盘导航以及浅色和深色主题。

**验收**　访客可从首页访问所有主要页面。窄屏无整页横向滚动，键盘焦点清晰，刷新后保留主题偏好。

### 第三阶段 · 博客系统

- [x] 实现 MDX 解析、文章列表、详情、归档、阅读时间、目录、代码高亮与复制。
- [x] 为每篇文章设置独立标题、摘要和规范网址。
- [x] 使用 Vitest 检查日期排序、草稿过滤、重复路径检测，使用 Playwright 验证导航与文章直达。

**验收**　添加一篇 MDX 后无需手写路由即可生成详情页。直接打开或刷新详情页成功，草稿未进入导出目录。

### 第四阶段 · 首次发布

- [x] 生成站点地图，检查页面元数据、资源路径和外部链接。
- [x] 启用部署任务，检查 GitHub Actions 运行记录及 Pages 发布地址。
- [x] 在正式域名验证首页、文章详情、文章归档、图片、主题切换和 404 页面。

**验收**　推送到 `main` 后网站自动更新，检查失败时跳过部署。若新版本上线后出现问题，在 `main` 撤销对应变更并重新通过工作流发布。

### 上线后迭代

根据文章数量和访问反馈逐步增加标签筛选、RSS、Pagefind 全文搜索、Giscus 评论、友情链接与过渡动画。每次加入第三方脚本后复查加载性能、隐私影响和无障碍体验。

## 7. 日常开发与发布

以下命令在工程初始化并配置对应的 `package.json` 脚本后使用。

```powershell
# 安装依赖并启动开发服务
pnpm install --frozen-lockfile
pnpm dev
```

提交前在另一个终端运行检查，确认静态产物可用。

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

例如，发布一篇不含额外资源的新文章时，只暂存该文章并核对变更。

```powershell
git status --short --branch
git add content/posts/react-hooks.mdx
git diff --cached
git commit -m "发布 React Hooks 学习笔记"
git push origin main
```

推送后在 [Actions 运行记录](https://github.com/Jankeize/Jankeize.github.io/actions) 确认检查和部署均成功，再访问正式网址核对文章。

## 8. 官方参考

- [Next.js 静态导出与功能限制](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js 中使用 Markdown 和 MDX](https://nextjs.org/docs/app/guides/mdx)
- [GitHub Pages 自定义工作流](https://docs.github.com/zh/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub Actions 工作流基础](https://docs.github.com/zh/actions/get-started/understand-github-actions)
