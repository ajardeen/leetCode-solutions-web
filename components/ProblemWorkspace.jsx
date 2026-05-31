// components/ProblemWorkspace.jsx
"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CodePreview } from "@/components/CodePreview"
import ReactMarkdown from "react-markdown"
import { BookOpen, Code } from "lucide-react"

export function ProblemWorkspace({ problem, codeString }) {
  const filename = problem.filePath.split("/").pop()

  // Reusable Problem Details Layout Panel
  const ProblemDetails = () => (
    <section className="flex h-full flex-col bg-card rounded-xl ">
      <div className="border-b bg-muted/40 p-4">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
          {problem.title}
        </h1>
        <span className="mt-2 inline-block rounded bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-900/30 dark:text-green-400">
          {problem.difficulty}
        </span>
      </div>
      <ScrollArea className="flex-1 p-5 md:p-6">
        <article className="prose max-w-none text-sm md:text-base">
          <ReactMarkdown>{problem.description}</ReactMarkdown>
        </article>
      </ScrollArea>
    </section>
  )

  return (
    <>
      {/* 1. Mobile & Tablet Layout: Tabbed Screen Views */}
      <div className="flex flex-1 flex-col overflow-hidden md:hidden">
        <Tabs
          defaultValue="problem"
          className="flex flex-1 flex-col overflow-hidden"
        >
          {/* Flat, Modern Sticky Tab Header Row */}
          <TabsList className="h-11 w-full justify-start rounded-none border-b bg-muted/30 p-0">
            <TabsTrigger
              value="problem"
              className="flex h-full items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Problem
            </TabsTrigger>
            <TabsTrigger
              value="solution"
              className="flex h-full items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground"
            >
              <Code className="h-3.5 w-3.5" />
              Solution
            </TabsTrigger>
          </TabsList>

          {/* Tab Screen Content Panes */}
          <TabsContent
            value="problem"
            className="m-0 flex-1 overflow-hidden outline-none data-[state=inactive]:hidden"
          >
            <ProblemDetails />
          </TabsContent>

          <TabsContent
            value="solution"
            className="m-0 flex-1 overflow-hidden bg-zinc-900/10 p-4 outline-none data-[state=inactive]:hidden dark:bg-zinc-950/40"
          >
            <CodePreview code={codeString} filename={filename} />
          </TabsContent>
        </Tabs>
      </div>

      {/* 2. Desktop View Layout: Dual Splitting Resizable Workspace Panes */}
      <div className="hidden flex-1 overflow-hidden md:flex">
        <ResizablePanelGroup direction="horizontal" className="flex-1 border-t ">
          <ResizablePanel defaultSize={40} minSize={25} className="">
            <ProblemDetails />
          </ResizablePanel>

          <ResizableHandle withHandle className="mx-1"/>

          <ResizablePanel defaultSize={60} minSize={30}>
            <div className="h-full bg-black/5 p-4 dark:bg-zinc-950/40">
              <CodePreview code={codeString} filename={filename} />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </>
  )
}
