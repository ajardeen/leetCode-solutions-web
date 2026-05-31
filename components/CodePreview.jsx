// components/CodePreview.jsx
"use client";

import { useEffect, useState } from "react";
import Prism from "prismjs";

// Make sure these language extensions are loaded so Prism splits JSX tags and props correctly
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-tsx";

import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CodePreview({ code, filename = "solution.js" }) {
  const [hasCopied, setHasCopied] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  // Dynamically flag the block type based on file extensions for accurate highlighting
  const isCodeJsx = filename.endsWith("jsx") || filename.endsWith("tsx") || filename.endsWith("ts");
  const languageClass = isCodeJsx ? "language-jsx" : "language-javascript";

  return (
    <div className="relative flex flex-col h-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-900/30">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 font-mono">
            {filename.split('.').pop()?.toUpperCase() || 'JS'}
          </span>
          <span className="text-xs font-medium font-mono text-zinc-500 dark:text-zinc-400">
            {filename}
          </span>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
          onClick={copyToClipboard}
        >
          {hasCopied ? (
            <Check className="h-3.5 w-3.5 text-green-500 dark:text-green-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </Button>
      </div>

      {/* Terminal Canvas Code Block Container */}
      <div className="flex-1 overflow-auto p-6 font-mono text-sm leading-relaxed no-scrollbar bg-white dark:bg-zinc-950">
        <pre className="!bg-transparent !p-0 !m-0 overflow-x-auto">
          <code className={languageClass}>{code}</code>
        </pre>
      </div>
    </div>
  );
}