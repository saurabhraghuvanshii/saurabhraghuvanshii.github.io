import { featured } from "@/data/projects";
import Preview from "./Preview";
import Tags from "./Tags";

export default function FeaturedProject() {
  return (
    <article className="feat">
      <div>
        <span className="badge">{featured.badge}</span>
        <h3>{featured.name}</h3>
        <p>{featured.summary}</p>
        <p className="mute">{featured.detail}</p>
        <Tags tags={featured.tags} />
        <div className="meta mono">
          <a href={featured.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a href={featured.website} target="_blank" rel="noopener">
            Website ↗
          </a>
        </div>
      </div>
      <a className="term shot" href={featured.website} target="_blank" rel="noopener">
        <span className="tb mono">
          <span>{featured.website.replace(/^https:\/\/|\/$/g, "")}</span>
          <span>↗</span>
        </span>
        <Preview preview={featured.preview} />
      </a>
    </article>
  );
}
