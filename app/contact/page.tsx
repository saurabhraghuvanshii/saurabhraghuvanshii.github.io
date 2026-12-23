import type { Metadata } from "next";
import Contact from "../components/Contact";
import Page from "../components/Page";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Page title="Have something worth building?">
      <Contact />
    </Page>
  );
}
