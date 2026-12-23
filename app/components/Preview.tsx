import Image from "next/image";
import type { Project } from "@/data/projects";

export default function Preview({ preview }: { preview: NonNullable<Project["preview"]> }) {
  const { src, still, alt, width, height } = preview;
  return (
    <picture>
      {still && <source srcSet={still} media="(prefers-reduced-motion: reduce)" />}
      <Image src={src} alt={alt} width={width} height={height} />
    </picture>
  );
}
