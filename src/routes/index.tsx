import { createFileRoute } from "@tanstack/react-router";
import { Experience } from "@/components/experience/Experience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For You — An Archival Apology" },
      {
        name: "description",
        content: "An interactive archival journal — memories, notes, and a handwritten letter, uncovered one page at a time.",
      },
      { property: "og:title", content: "For You — An Archival Apology" },
      { property: "og:description", content: "An interactive archival journal, uncovered one page at a time." },
    ],
  }),
  component: Index,
});

function Index() {
  return <Experience />;
}
