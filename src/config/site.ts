export const site = {
  name: "Jankeize",
  url: "https://jankeize.github.io",
  github: "https://github.com/Jankeize",
  repo: "https://github.com/Jankeize/Jankeize.github.io",
  description: "Jankeize 的个人网站，记录前端开发、项目实践和技术笔记。",
};
export const nav = [
  ["/", "首页"],
  ["/blog/", "文章"],
  ["/projects/", "项目"],
  ["/archives/", "归档"],
  ["/about/", "关于"],
] as const;
export function pageMeta(title: string, path: string, description = site.description) {
  return { title, description, alternates: { canonical: site.url + path } };
}
