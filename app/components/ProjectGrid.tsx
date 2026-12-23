import { earlier, projects } from "@/data/projects";
import Preview from "./Preview";
import Tags from "./Tags";

export default function ProjectGrid() {
  return (
    <>
      <div className="projs">
        {projects.map((p) => (
          <article key={p.name} className={p.wide ? "proj wide" : "proj"}>
            {p.preview && (
              <a className="term shot" href={p.website ?? p.github} target="_blank" rel="noopener">
                <Preview preview={p.preview} />
              </a>
            )}
            <div className="body">
              <h3>
                {p.name}{" "}
                <span className="links">
                  {p.website && (
                    <a href={p.website} target="_blank" rel="noopener">
                      Website ↗
                    </a>
                  )}
                  <a href={p.github} target="_blank" rel="noopener">
                    GitHub ↗
                  </a>
                </span>
              </h3>
              <p>{p.summary}</p>
              <p className="mute">{p.detail}</p>
              <Tags tags={p.tags} className="stack" />
            </div>
          </article>
        ))}
      </div>
      <div className="earlier mono">
        <span>Earlier:</span>
        {earlier.map((e) => (
          <a key={e.href} href={e.href} target="_blank" rel="noopener">
            {e.label} ↗
          </a>
        ))}
      </div>
    </>
  );
}
