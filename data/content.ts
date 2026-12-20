export const person = {
  // Set to an image in public/images when a portrait is ready.
  photo: "",
  name: "Ansh Tiwari",
  role: "Full-stack web developer",
  location: "Bhilwara, India",
  email: "anshtiwari231102@gmail.com",
  github: "https://github.com/Ansht23",
  linkedin: "https://www.linkedin.com/in/ansh-tiwari23/",
};
export const projects = [
  {
    id: "maison",
    name: "Maison",
    category: "COMMERCE, CONSIDERED",
    description: "A storefront built around order and inventory consistency.",
    image: "/images/maison.jpg",
    color: "#dce4d5",
    url: "https://maison-ansht23.vercel.app",
    repo: "https://github.com/Ansht23/maison",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    details:
      "An e-commerce storefront and seller dashboard that connect the shopping experience to inventory management.",
    bullets: [
      "Prices and discounts are validated on the server.",
      "Each order and its stock update commit in one PostgreSQL transaction.",
      "Integration tests cover simulated checkout, cancellation, stock restoration, and account isolation.",
    ],
    extra: {
      label: "Open seller dashboard",
      url: "https://maison-ansht23.vercel.app/admin",
    },
  },
  {
    id: "flowdesk",
    name: "Flowdesk",
    category: "A LITTLE LESS CHAOS",
    description: "A team workspace with explicit permissions and conflict-aware edits.",
    image: "/images/flowdesk.jpg",
    color: "#e5dff5",
    url: "https://flowdesk-ansht23.vercel.app",
    repo: "https://github.com/Ansht23/flowdesk",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    details:
      "A collaborative project workspace with board, list, and calendar views.",
    bullets: [
      "Single-use invitations and role-based permissions keep workspaces controlled.",
      "Activity history records what changes across the team.",
      "PostgreSQL row locks and revision checks prevent simultaneous task and document edits from silently overwriting each other.",
    ],
  },
  {
    id: "devlens",
    name: "DevLens",
    category: "MAKE SENSE OF THE CODE",
    description: "Repository comparisons and reports that account for API rate limits.",
    image: "/images/devlens.jpg",
    color: "#d8eaf2",
    url: "https://devlens-ansht23.vercel.app",
    repo: "https://github.com/Ansht23/devlens",
    stack: ["Next.js", "GitHub API", "Neon"],
    details:
      "GitHub repository analytics with comparisons, commit and language visualizations, and exportable reports.",
    bullets: [
      "Compare public repositories using the GitHub REST API.",
      "Export reports as Markdown or printable PDFs.",
      "Timestamped snapshots in Neon keep reports available when GitHub rate limits apply.",
    ],
  },
];
export type Project = (typeof projects)[number];
export const experiments = [
  {
    name: "Pulse",
    kind: "Sales dashboard",
    url: "https://pulse-next-tau.vercel.app",
    image: "/images/pulse.png",
  },
  {
    name: "Forma",
    kind: "Print shop",
    url: "https://forma-next-beta.vercel.app",
    image: "/images/forma.png",
  },
  {
    name: "Relay",
    kind: "Task board",
    url: "https://relay-next-omega.vercel.app",
    image: "/images/relay.png",
  },
];
export const skills = [
  {
    name: "The interface",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Under the hood",
    items: ["Node.js", "PostgreSQL", "Prisma", "Supabase"],
  },
  {
    name: "Build & ship",
    items: ["Git", "Vercel", "Shopify", "Wix Studio", "FlutterFlow"],
  },
];
