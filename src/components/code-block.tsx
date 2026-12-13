"use client";
import { Copy, Check } from "lucide-react";
import { useRef, useState, type ComponentProps } from "react";
export function CodeBlock(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? "");
      setStatus("已复制");
    } catch {
      setStatus("请手动复制");
    }
    setTimeout(() => setStatus(""), 2000);
  }
  return (
    <div className="code">
      <pre {...props} ref={ref} tabIndex={0} />
      <button aria-label="复制代码" onClick={copy}>
        {status === "已复制" ? <Check size={16} /> : <Copy size={16} />}
        <span aria-live="polite">{status}</span>
      </button>
    </div>
  );
}
