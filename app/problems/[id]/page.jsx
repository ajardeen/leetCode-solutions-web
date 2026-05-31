// app/problems/[id]/page.jsx
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { problems } from "@/data/problems";
import { Navbar } from "@/components/Navbar";
import { ProblemWorkspace } from "@/components/ProblemWorkspace";

export default async function ProblemPage({ params }) {
  const { id } = await params;
  const problem = problems.find((p) => p.id === id);

  if (!problem) {
    notFound();
  }

  const fullPath = path.join(process.cwd(), "data", "code", problem.filePath);
  let codeString = "";

  try {
    codeString = fs.readFileSync(fullPath, "utf8");
  } catch (error) {
    codeString = `// Error: Could not load code file at ${problem.filePath}`;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background" suppressHydrationWarning>
      {/* Persistent Global Nav Header Elements */}
      <Navbar problems={problems} currentProblem={problem} />

      {/* Responsive Viewport Management Layer */}
      <main className="flex flex-1 overflow-hidden">
        <ProblemWorkspace problem={problem} codeString={codeString} />
      </main>
    </div>
  );
}