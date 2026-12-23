import type { Metadata } from "next";
import Page from "../components/Page";
import StackTable from "../components/StackTable";

export const metadata: Metadata = { title: "Stack" };

export default function StackPage() {
  return (
    <Page title="Stack">
      <StackTable />
    </Page>
  );
}
