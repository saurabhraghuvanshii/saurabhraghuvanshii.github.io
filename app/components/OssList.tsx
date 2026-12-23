import { oss } from "@/data/oss";
import Rich from "./Rich";

function Pr({ id }: { id: string }) {
  const open = id.startsWith("open:");
  const [repo, number] = id.replace("open:", "").split("#");
  return (
    <a className="tag pr" href={`https://github.com/${repo}/pull/${number}`} target="_blank" rel="noopener">
      {repo.split("/")[1]} #{number}
      {open && " (open)"}
    </a>
  );
}

// One organization open at a time keeps the page short.
export default function OssList() {
  return (
    <div className="oss">
      {oss.map((org, i) => (
        <details key={org.name} name="oss" open={i === 0}>
          <summary>
            <b>{org.name}</b>
            <span className="mono mute">{org.count}</span>
          </summary>
          {org.about && <p className="mute">{org.about}</p>}
          <ul>
            {org.items.map((item) => (
              <li key={item.text}>
                <Rich text={item.text} />
                {item.prs && (
                  <span className="prs">
                    {item.prs.map((id) => (
                      <Pr key={id} id={id} />
                    ))}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <a className="mono" href={org.href} target="_blank" rel="noopener">
            See the merged PRs ↗
          </a>
        </details>
      ))}
    </div>
  );
}
