import type { Metadata } from "next";
import ContributionGraph from "../components/ContributionGraph";
import Job from "../components/Job";
import OssList from "../components/OssList";
import Page from "../components/Page";
import Section from "../components/Section";
import Stats from "../components/Stats";
import { experience } from "@/data/experience";
import { allPrs } from "@/data/oss";
import { ossGist } from "@/data/stack";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <Page title="Experience">
      <Section id="roles" label="Roles">
        {experience.map((job) => (
          <Job key={job.title} job={job} />
        ))}
      </Section>
      <Section id="open-source" label="Open source">
        <Stats />
        <OssList />
        <p className="oss-more">
          <a href={allPrs} target="_blank" rel="noopener">
            All merged PRs on GitHub ↗
          </a>{" "}
          <a href={ossGist} target="_blank" rel="noopener">
            Full write-up ↗
          </a>
        </p>
        <ContributionGraph />
      </Section>
    </Page>
  );
}
