// components/Navbar.jsx
"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Code2, Menu, Search, X } from "lucide-react"
import Link from "next/link"

export function Navbar({ problems, currentProblem }) {
  const [isOpen, setIsOpen] = useState(false)

  // State for search and difficulty filtration
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")

  const difficulties = ["All", "Easy", "Medium", "Hard"]

  // Performance-optimized search and filter matching
  const filteredProblems = useMemo(() => {
    return problems.filter((prob) => {
      const matchesSearch = prob.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
      const matchesDifficulty =
        selectedDifficulty === "All" || prob.difficulty === selectedDifficulty
      return matchesSearch && matchesDifficulty
    })
  }, [problems, searchQuery, selectedDifficulty])

  // Difficulty badge coloring map
  const getDifficultyStyles = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-transparent"
      case "Medium":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-transparent"
      case "Hard":
        return "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400 border-transparent"
      default:
        return ""
    }
  }

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b bg-secondary px-6 py-3">
      <div className="flex items-center gap-4">
        {/* Left Side Sliding Drawer */}
        <Drawer direction="left" open={isOpen} onOpenChange={setIsOpen}>
          <DrawerTrigger asChild>
            <Button variant="secondary" size="sm">
              <Menu className="h-5 w-5" />
              <span className="ml-1 text-sm font-bold">Problem List</span>
            </Button>
          </DrawerTrigger>

          {/* 
            FIXED CHANGES: 
            - Changed max-w-[340px] to w-[400px] to increase layout width.
            - Added inset-y-0 left-0 fixed to override mobile container offsets.
            - Added rounded-none to remove the inner floating capsule border appearance.
          */}
          <DrawerContent className="fixed inset-y-0 left-0 flex h-full w-[400px] flex-col gap-0 rounded-none border-y-0 border-r border-l-0 bg-background p-0 focus:outline-none">
            <DrawerHeader className="space-y-4 border-b p-5 text-left">
              <DrawerTitle className="ml-2 flex items-center gap-2 text-2xl font-bold">
                Problem List
              </DrawerTitle>

              {/* 1. Real-time Search Input Field */}
              <div className="relative">
                <Search className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search problems..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 pr-8 pl-9"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute top-2.5 right-2.5 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* 2. Filter Buttons for Difficulty */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {difficulties.map((diff) => {
                  const isCurrent = selectedDifficulty === diff
                  return (
                    <Button
                      key={diff}
                      size="sm"
                      variant={isCurrent ? "default" : "outline"}
                      className="h-7 rounded-md px-2.5 text-xs font-medium"
                      onClick={() => setSelectedDifficulty(diff)}
                    >
                      {diff}
                    </Button>
                  )
                })}
              </div>
            </DrawerHeader>

            {/* List container with ScrollArea */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-1">
                {filteredProblems.length > 0 ? (
                  filteredProblems.map((prob, idx) => {
                    const isActive = currentProblem?.id === prob.id

                    return (
                      <Link
                        key={prob.id}
                        href={`/problems/${prob.id}`}
                        onClick={() => setIsOpen(false)} // Auto-close drawer
                        /* 
                          FIXED CHANGES: 
                          - Changed flex-col to flex-row items-center justify-between.
                          - Keeps the entire item clean in a single row line.
                        */
                        className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3 text-sm transition-colors ${
                          isActive
                            ? "border-primary/20 bg-primary/10"
                            : "border-transparent hover:bg-muted/50"
                        }`}
                      >
                        <span
                          className={`truncate font-medium ${isActive ? "text-primary" : "text-foreground"}`}
                        >
                          {idx + 1}.{prob.title}
                        </span>

                        {/* FIXED CHANGES: Badge is grouped directly on the right end of the line */}
                        <div className="flex-shrink-0">
                          <Badge
                            variant="outline"
                            className={`px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${getDifficultyStyles(prob.difficulty)}`}
                          >
                            {prob.difficulty}
                          </Badge>
                        </div>
                      </Link>
                    )
                  })
                ) : (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No problems found matching criteria.
                  </div>
                )}
              </div>
            </ScrollArea>
          </DrawerContent>
        </Drawer>

        {/* Global Logo Identity Group */}
        <div className="flex items-center gap-2 border-l border-muted pl-4 text-lg font-bold">
          {/* <Code2 className="h-6 w-6 text-primary" /> */}
          {/* <span>LeetCode Vault</span> */}
          {/* {currentProblem && (
            <span className="ml-2 hidden items-center gap-1 rounded-md  px-2.5 py-0.5 text-sm font-normal text-primary sm:inline-flex">
             Problem : {currentProblem.title}
            </span>
          )} */}
        </div>
      </div>
      <div>
        <Button variant="default" size="sm" asChild>
          <a
            href="https://ajardeen.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Developer: ajardeen
          </a>
        </Button>
      </div>
    </header>
  )
}
