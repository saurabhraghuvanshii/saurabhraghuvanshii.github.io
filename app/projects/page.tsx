import type { Metadata } from "next";
import FeaturedProject from "../components/FeaturedProject";
import Page from "../components/Page";
import ProjectGrid from "../components/ProjectGrid";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <Page title="Projects">
      <FeaturedProject />
      <ProjectGrid />
    </Page>
  );
}
