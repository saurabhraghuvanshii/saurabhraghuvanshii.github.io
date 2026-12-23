import type { ReactNode } from "react";
import Footer from "./Footer";

export default function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="wrap page">
      <h1>{title}</h1>
      {children}
      <Footer />
    </main>
  );
}
