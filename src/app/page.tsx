import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderOpen, BookOpen, Feather } from "lucide-react";
import { site } from "@/config/site";
import { getPosts } from "@/lib/posts";
import { ProjectCard, Posts, SectionTitle } from "@/components/sections";

export const metadata = { alternates: { canonical: site.url + "/" } };
export default async function Home() {
  const posts = await getPosts();
  return (
    <>
      <section className="hero">
        <div className="scenery">
          <Image
            src="/images/mountains.webp"
            width={1774}
            height={887}
            alt="日出时的群山、松林与河谷小屋"
            preload
          />
        </div>
        <div className="welcome">
          <h1>
            你好，我是{" "}
            <strong>
              {site.name}
              <span>.</span>
            </strong>
          </h1>
          <p>
            热爱前端开发与设计，
            <br />
            在这里分享技术笔记与项目实践。
          </p>
          <div className="actions">
            <Link className="primary" href="/blog/">
              <BookOpen size={18} />
              阅读文章
            </Link>
            <Link className="secondary" href="/about/">
              关于我 <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <div className="features">
        <section>
          <SectionTitle name="最新文章" href="/blog/">
            <Feather />
          </SectionTitle>
          <Posts posts={posts.slice(0, 3)} />
        </section>
        <section>
          <SectionTitle name="精选项目" href="/projects/">
            <FolderOpen />
          </SectionTitle>
          <ProjectCard />
        </section>
      </div>
    </>
  );
}
