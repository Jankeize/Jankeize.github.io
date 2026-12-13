import { describe, it, expect } from "vitest";
import { outline, published } from "../src/lib/articles";

const post = {
  title: "文章",
  slug: "first",
  description: "简介",
  date: "2026-11-02",
  tags: ["CSS"],
  draft: false,
};
describe("文章清单", () => {
  it("按时间倒序排列，过滤草稿", () => {
    const next = { ...post, slug: "second", date: "2026-12-03" };
    expect(published([post, { ...post, slug: "draft", draft: true }, next])).toEqual([next, post]);
  });
  it("阻止重复网址", () => expect(() => published([post, post])).toThrow("重复"));
  it.each([
    { date: "2026-02-30" },
    { date: "2026/03/01" },
    { title: " " },
    { tags: [] },
    { slug: "../oops" },
  ])("拒绝无效内容 %j", (fields) => expect(() => published([{ ...post, ...fields }])).toThrow());
  it("标题可重复，代码块中的标题不进入目录", () => {
    expect(outline("## 示例\n\n~~~\n## test\n~~~\n\n## 示例")).toEqual({
      headings: [
        { label: "示例", id: "示例" },
        { label: "示例", id: "示例-1" },
      ],
      minutes: 1,
    });
  });
});
