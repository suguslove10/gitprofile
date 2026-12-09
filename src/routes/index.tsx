import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suguresh — Cloud & DevOps Engineer" },
      { name: "description", content: "Suguresh builds AWS, Kubernetes and Terraform infrastructure that sleeps through 3AM." },
      { property: "og:title", content: "Suguresh — Cloud & DevOps Engineer" },
      { property: "og:description", content: "AWS · Kubernetes · Terraform · CI/CD — infrastructure that sleeps through 3AM." },
    ],
  }),
  component: Page,
});
