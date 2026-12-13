import { getPosts } from "@/lib/posts";
import { Posts, Intro } from "@/components/sections";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("文章", "/blog/", "关于前端开发、设计和网站搭建的技术笔记。");
export default async function Blog() {
  const posts = await getPosts();
  return (
    <section className="inner">
      <Intro title="文章">前端开发与设计笔记，共 {posts.length} 篇。</Intro>
      <Posts posts={posts} full />
    </section>
  );
}
