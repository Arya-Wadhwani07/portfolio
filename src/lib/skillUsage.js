import { experience } from "../data/experience";
import { featuredProjects, moreProjects } from "../data/projects";

/** Every place a skill appears in the site's data: work entries first, then projects. */
export function usedIn(skill) {
  const work = experience
    .filter((e) => e.stack.includes(skill))
    .map((e) => ({ kind: "Work", title: e.company, sub: e.role }));
  const featured = featuredProjects
    .filter((p) => p.stack.includes(skill))
    .map((p) => ({ kind: "Project", title: p.title, sub: p.kind }));
  const more = moreProjects
    .filter((p) => p.stack.includes(skill))
    .map((p) => ({ kind: "Project", title: p.title, sub: p.date }));
  return [...work, ...featured, ...more];
}
