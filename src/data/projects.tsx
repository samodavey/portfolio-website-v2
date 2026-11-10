export type Project = {
  rank: "A" | "K" | "Q";
  title: string;
  summary: string;
  href: string;
  tilt: number; // degrees, used for the fanned-hand look on desktop
};

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.";

// Replace with your real projects.
export const projects: Project[] = [
  { rank: "A", title: "Project One", summary: lorem, href: "#", tilt: -4 },
  { rank: "K", title: "Project Two", summary: lorem, href: "#", tilt: 0 },
  { rank: "Q", title: "Project Three", summary: lorem, href: "#", tilt: 4 },
];