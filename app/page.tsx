// app/page.jsx
import { redirect } from "next/navigation";
import { problems } from "@/data/problems";

export default function RootPage() {
  // Grab the very first problem from your list array dynamically
  const firstProblemId = problems[0]?.id || "two-sum";

  // Redirect the user automatically to /problems/two-sum
  redirect(`/problems/${firstProblemId}`);
}