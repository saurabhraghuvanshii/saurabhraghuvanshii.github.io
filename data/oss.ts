// `prs` entries are "owner/repo#number". Prefix with "open:" while a PR is unmerged.
export type OssOrg = {
  name: string;
  count: string;
  href: string;
  about?: string;
  items: { text: string; prs?: string[] }[];
};

const merged = (scope: string) =>
  `https://github.com/search?type=pullrequests&q=${encodeURIComponent(`is:pr is:merged author:saurabhraghuvanshii ${scope}`)}`;

export const allPrs = merged("");

export const oss: OssOrg[] = [
  {
    name: "Meshery and Layer5",
    count: "150+ PRs",
    href: merged("org:layer5io org:meshery org:meshery-extensions"),
    about: "CNCF platform for managing Kubernetes and cloud native infrastructure.",
    items: [
      {
        text: "Led the layer5.io migration from **Gatsby to Hugo**: tooling, a design system from Sistent tokens, every content collection at its live URL, and interactive features as page-scoped JS islands.",
        prs: ["layer5io/layer5#8635", "layer5io/layer5#8649", "layer5io/layer5#8651", "layer5io/layer5#8654"],
      },
      {
        text: "Cut the Layer5 website's peak build memory from **13.4 to 9.9 GB**, so the 1,348-page site builds on an 8 GB machine.",
        prs: ["layer5io/layer5#8052"],
      },
      {
        text: "Made the Sistent package tree-shakeable. A single-component build went from **14.7 to 2.3 MB**.",
        prs: ["open:layer5io/sistent#1841"],
      },
      {
        text: "Brought React 18 to MUI DataTables across 48+ files, then removed an icon barrel that made consumers parse about 10,800 modules.",
        prs: ["layer5io/mui-datatables#25", "layer5io/mui-datatables#93"],
      },
      { text: "Fixed `.html` URL routing on the Layer5 website.", prs: ["layer5io/layer5#7414"] },
    ],
  },
  {
    name: "stdlib-js",
    count: "29 PRs",
    href: merged("org:stdlib-js"),
    about: "JavaScript standard library for numerical and scientific computing.",
    items: [
      {
        text: "Wrote C implementations of statistical distribution functions, including Poisson `logpmf` and Lévy `quantile`.",
        prs: ["stdlib-js/stdlib#5194", "stdlib-js/stdlib#4756"],
      },
      { text: "Expanded test coverage for BLAS extended routines and refactored random number generation in benchmarks." },
    ],
  },
  {
    name: "Jenkins",
    count: "12 PRs",
    href: merged("org:jenkinsci org:jenkins-infra"),
    items: [
      { text: "Added client-side search to Jenkins Stories with `js-search`.", prs: ["jenkins-infra/stories#143"] },
      {
        text: "Built dark mode for the docs site and light mode for Stories.",
        prs: ["jenkins-infra/docs.jenkins.io#189", "jenkins-infra/stories#147"],
      },
    ],
  },
  {
    name: "JoinMarket WebUI",
    count: "7 PRs",
    href: merged("org:joinmarket-webui"),
    items: [
      {
        text: "Built GitHub Packages publishing and draft-release workflows for the TypeScript API SDK.",
        prs: ["joinmarket-webui/joinmarket-api-ts#4", "joinmarket-webui/joinmarket-api-ts#9"],
      },
      { text: "Rebuilt the tables on TanStack Table.", prs: ["joinmarket-webui/jam#977"] },
      { text: "Added error handling for fee configuration.", prs: ["joinmarket-webui/jam#971"] },
      {
        text: "Keeps the fidelity bond dialog open while coins are being frozen, so closing it mid-step can't hide the result.",
        prs: ["open:joinmarket-webui/jam#1724"],
      },
    ],
  },
  {
    name: "Google DeepMind, Formal Conjectures",
    count: "4 PRs",
    href: merged("org:google-deepmind"),
    items: [{ text: "Formalized Erdős problems 42, 44, 329 and 707 in **Lean**." }],
  },
  {
    name: "Cal.com",
    count: "4 PRs",
    href: merged("repo:calcom/cal.diy"),
    items: [
      { text: "Fixed duplicate events in attendees' calendars caused by a wrong `icalUid`.", prs: ["calcom/cal.diy#23658"] },
      { text: "Fixed `[object Object]` showing on event pages.", prs: ["calcom/cal.diy#24643"] },
    ],
  },
  {
    name: "KubeStellar",
    count: "4 PRs",
    href: merged("repo:kubestellar/ui"),
    about: "CNCF multi-cluster Kubernetes configuration management.",
    items: [{ text: "Added structured logging across the backend services.", prs: ["kubestellar/ui#1004"] }],
  },
  {
    name: "JSON Schema",
    count: "3 PRs",
    href: merged("org:json-schema-org"),
    items: [
      { text: "Fixed a Next.js caching issue on the website.", prs: ["json-schema-org/website#1185"] },
      { text: "Turned off analytics in development mode.", prs: ["json-schema-org/website#1134"] },
      { text: "Added the Open Contracting Data Standard to the landscape.", prs: ["json-schema-org/landscape#104"] },
    ],
  },
  {
    name: "Mastra and others",
    count: "Single fixes",
    href: allPrs,
    items: [
      {
        text: "**Mastra:** fixed durable agent runs that stayed on \"running\" after another process recovered them.",
        prs: ["mastra-ai/mastra#32739"],
      },
      { text: "**Coolify:** deploy straight from a container image hash.", prs: ["coollabsio/coolify#6472"] },
      { text: "**Lima (CNCF):** standardized C code style in `socket_vmnet`.", prs: ["lima-vm/socket_vmnet#120"] },
      { text: "**Kubi SDK:** four tested fixes in the TypeScript SDK.", prs: ["open:trykubi/kubi-sdk#19"] },
      { text: "**code100x:** fixed video player sizing.", prs: ["code100x/cms#1563"] },
    ],
  },
];
