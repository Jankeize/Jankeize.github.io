# Jankeize 个人网站

[访问网站](https://jankeize.github.io/) · [开发方案](./DEVELOPMENT_PLAN.md) · [构建记录](https://github.com/Jankeize/Jankeize.github.io/actions)

使用 Next.js App Router、React、TypeScript、Tailwind CSS 和 MDX 开发。静态生成首页、文章、归档、项目与关于页面，部署到 GitHub Pages。

## 本地开发

使用 Node.js 24.8.0 和 pnpm 11.1.2。没有 pnpm 时可先执行 `npm install -g pnpm@11.1.2`。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

在浏览器打开 [localhost:3000](http://localhost:3000)。源码在 `src/app/`，公共组件在 `src/components/`，个人链接与导航在 `src/config/site.ts`，项目资料在 `content/projects/`，插画在 `public/images/`。

## 写文章

在 `content/posts/` 中新建文件，例如 `first-note.mdx`。文件名使用小写英文、数字与短横线，发布后对应 `/blog/first-note/`。保留以下字段，把正文放在导出对象后。二级标题会自动生成目录。

```mdx
export const metadata = {
  title: "第一篇笔记",
  description: "记录今天解决的问题。",
  date: "2026-12-13",
  tags: ["React"],
  draft: true,
}

## 从一个问题开始

这里写正文。
```

将 `draft` 设为 `false` 后构建，首页、文章列表、归档与站点地图会同步更新。仓库源文件公开，请勿在草稿中保存敏感信息。MDX 可以执行代码，只提交可信内容。

## 检查与发布

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

浏览器测试会在 4173 端口临时启动静态服务器。也可以单独运行 `pnpm preview` 检查 [静态导出结果](http://localhost:4173)。如在 Windows 上使用已安装的 Edge，先在 PowerShell 中设置 `$env:BROWSER_CHANNEL = "msedge"`，可跳过安装 Chromium。

仓库的 Pages 发布源选择 GitHub Actions。提交给 `main` 的拉取请求只运行检查。推送到 `main` 后，[工作流](./.github/workflows/deploy.yml) 依次检查、构建、测试并部署 `out/`。请勿提交构建目录。

上线后可在 PowerShell 中运行以下命令复测正式网站。完成后清除变量，后续测试将继续访问本地。

```powershell
$env:SITE_URL = "https://jankeize.github.io"
pnpm test:e2e
Remove-Item Env:SITE_URL
```
