import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { article, getPosts } from "@/lib/posts";
import { pageMeta } from "@/config/site";

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function find({ params }: Props) {
  const { slug } = await params;
  const post = (await getPosts()).find((item) => item.slug === slug);
  if (!post) notFound();
  return post;
}
export async function generateMetadata(props: Props) {
  const post = await find(props);
  return pageMeta(post.title, "/blog/" + post.slug + "/", post.description);
}
export default async function Post(props: Props) {
  const post = await find(props);
  const { Body, minutes, headings } = await article(post.slug);
  return (
    <article className="detail">
      <Link className="more" href="/blog/">
        <ArrowLeft size={15} />
        全部文章
      </Link>
      <h1>{post.title}</h1>
      <div className="row-meta flex flex-wrap items-center gap-2">
        <time>{post.date}</time>
        <span className="sep" />
        <Clock3 size={15} />
        {minutes} 分钟阅读
        {post.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="article-grid">
        {headings.length > 0 && (
          <aside>
            <nav aria-label="文章目录">
              <strong>文章目录</strong>
              {headings.map(({ id, label }) => (
                <a key={id} href={"#" + id}>
                  {label}
                </a>
              ))}
            </nav>
          </aside>
        )}
        <div className="prose">
          <Body />
        </div>
      </div>
    </article>
  );
}
