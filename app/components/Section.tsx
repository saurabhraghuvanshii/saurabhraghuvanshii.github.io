import type { ReactNode } from "react";

// Two-column section: sticky mono label in the gutter, content on the right.
export default function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <div className="sec">
        <h2>{label}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
