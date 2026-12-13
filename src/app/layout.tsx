import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/config/site";
import { Header } from "@/components/header";
import "@fontsource-variable/lora";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/icon.svg" },
  metadataBase: new URL(site.url),
  title: { default: site.name + " · 个人网站", template: "%s · " + site.name },
  description: site.description,
  authors: [{ name: site.name }],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body id="top">
        <a className="skip" href="#main">
          跳到正文
        </a>
        <Header />
        <main id="main" className="wrap grow">
          {children}
        </main>
        <footer className="wrap flex items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} <Link href="/">{site.name}</Link>
          </span>
          <a className="more" href="#top">
            回到顶部 <ArrowUp size={15} />
          </a>
        </footer>
      </body>
    </html>
  );
}
