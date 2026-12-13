import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight } from "lucide-react";
import { project } from "../../content/projects/site";
import type { Post } from "@/lib/articles";

export function SectionTitle({
  name,
  href,
  children,
}: {
  name: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-title flex items-center justify-between">
      <h2 className="flex items-center gap-2.5">
        {children}
        {name}
      </h2>
      <Link className="more" href={href}>
        查看全部 <ArrowRight size={16} />
      </Link>
    </div>
  );
}
export function Posts({ posts, full = false }: { posts: Post[]; full?: boolean }) {
  return (
    <ul className="rows">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link className="row group" href={"/blog/" + post.slug + "/"}>
            <div>
              <h3>{post.title}</h3>
              {full && <p>{post.description}</p>}
              <div className="row-meta flex flex-wrap items-center gap-2">
                <CalendarDays size={14} />
                <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
                <span className="sep" />
                {post.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <ChevronRight
              size={19}
              className="shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
export function ProjectCard() {
  return (
    <a className="project group" href={project.source} target="_blank" rel="noreferrer">
      <div className="overflow-hidden">
        <Image
          loading="eager"
          width={1923}
          height={818}
          src={project.image}
          alt="山间书桌上的复古电脑与咖啡"
          className="w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="info">
        <h3 className="flex items-center justify-between">
          {project.name}
          <ArrowUpRight size={20} />
        </h3>
        <p>{project.summary}</p>
        <div className="flex gap-2 flex-wrap">
          {project.stack.map((stack) => (
            <span key={stack} className="tag">
              {stack}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
export function Intro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="intro">
      <h1>
        {title}
        <span>.</span>
      </h1>
      {children && <p>{children}</p>}
    </div>
  );
}
