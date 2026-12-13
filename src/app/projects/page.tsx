import Link from "next/link";
import { ProjectCard, Intro } from "@/components/sections";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("项目", "/projects/", "查看 Jankeize 的开源项目与技术实现。");
export default function Projects() {
  return (
    <section className="inner">
      <Intro title="项目">从一个实际问题出发，记录解决它的过程。</Intro>
      <div className="project-details">
        <ProjectCard />
        <div className="prose">
          <h2>把写作和发布连起来</h2>
          <p>
            我希望写完文章后，不必再逐页更新首页、归档和站点地图。这个网站用同一份 MDX
            清单生成这些页面，给每篇文章留一个固定网址。
          </p>
          <p>
            代码推送后，GitHub Actions
            会检查类型、生成静态文件，并用浏览器打开文章。所有检查通过后才会更新网站。
          </p>
          <Link href="/blog/">阅读开发笔记 →</Link>
        </div>
      </div>
    </section>
  );
}
