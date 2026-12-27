export interface ProjectEntry {
  title: string;
  description: string;
  stack: string[];
  url: string;
  comingSoon?: boolean;
}

export const projects: ProjectEntry[] = [
  {
    title: "Where'd My Money Go",
    description:
      "A budgeting app that shows what's safe to spend after upcoming bills and savings, not just what you've already spent. Tracks accounts, transactions, budgets and savings goals, with a no-sign-up demo filled with sample data.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Vercel",
    ],
    url: "https://whered-my-money-go.vercel.app/goals",
  },
  {
    title: "Personal Portfolio",
    description:
      "My personal portfolio site built with Next.js and TypeScript, featuring an interactive Three.js robot that follows your cursor and reacts to each section, smooth 3D page transitions, and a contact form.",
    stack: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    url: "https://jorgeadanza.vercel.app/",
  },
  {
    title: "Blog App",
    description:
      "A multilingual blog platform with internationalization support, content management via Nuxt Studio, and a polished UI using NuxtUI.",
    stack: [
      "Nuxt.js",
      "Vue",
      "NuxtUI",
      "Nuxt Content",
      "Nuxt Studio",
      "I18N",
      "Vercel",
    ],
    url: "https://blog-app-mu-blond.vercel.app/",
  },
  {
    title: "Buggy Wedding Proposal",
    description:
      'A playful wedding proposal app built for my girlfriend, posing the big yes-or-no question. Hover over "No" and it dodges away, and pressing "Yes" triggers a joyful celebration animation.',
    stack: ["React", "Vercel"],
    url: "https://ladyg-ryu-proposal.vercel.app/",
  },
];
