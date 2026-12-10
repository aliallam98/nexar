export interface Stage {
  slug: string;
  n: string;
  title: string;
  accent: string;
  readTime: string;
  excerpt: string;
  lede: string;
  tags: string[];
  body: string[];
  heading: string;
  list: string[];
}

export const stages: Stage[] = [
  {
    slug: "planning",
    n: "01",
    title: "Planning",
    accent: "#B8503F",
    readTime: "3 min read",
    excerpt:
      "Scoping the problem before touching a single line of code — timelines, resourcing, and the questions worth asking early.",
    lede: "Every build starts as a bet. Planning is where you decide how big a bet you're willing to make, and what you need to know before you place it.",
    tags: ["Scope", "Timeline", "Risk"],
    body: [
      "Planning gets treated as overhead, something to rush through so the 'real work' can start. In practice it's the cheapest place to be wrong. A mistaken assumption caught here costs an afternoon of conversation. The same mistake caught during implementation costs a rewrite.",
      "Good planning isn't a Gantt chart, it's a short list of decisions someone had to actually make: what's in scope, what's explicitly out, who owns which calls, and what would have to be true for the estimate to blow up. Write that list down. Revisit it when the project starts drifting, because it will.",
    ],
    heading: "What actually gets decided here",
    list: [
      "The smallest version of the product that's still worth shipping",
      "Who has final say when priorities conflict",
      "The two or three risks most likely to blow the timeline",
      "How progress will be checked before it's too late to change course",
    ],
  },
  {
    slug: "analysis",
    n: "02",
    title: "Analysis",
    accent: "#3C4A7D",
    readTime: "4 min read",
    excerpt:
      "Turning a plan into requirements someone can actually build against — and surfacing the constraints nobody mentioned yet.",
    lede: "Analysis is translation work. A plan describes an outcome; analysis describes the system that has to produce it, in enough detail that two engineers would build the same thing.",
    tags: ["Requirements", "Constraints", "Data"],
    body: [
      "This is the stage where vague intentions get tested against reality — existing systems, data shapes, third-party APIs that don't do quite what the docs claim. Most of the genuinely hard problems in a project reveal themselves here, not during implementation.",
      "The output isn't a document nobody reads again. It's a shared, specific enough understanding that when two people build against it independently, they arrive at compatible answers. If that's not true yet, the analysis isn't done, no matter how many pages it runs to.",
    ],
    heading: "Questions this stage should answer",
    list: [
      "What does the system already do that we need to work around, not replace",
      "Where does the data actually live, and in what shape",
      "What happens at the edges — empty states, failures, concurrent access",
      "Which requirements are fixed and which are negotiable",
    ],
  },
  {
    slug: "design",
    n: "03",
    title: "Design",
    accent: "#1F8A82",
    readTime: "4 min read",
    excerpt:
      "Choosing the shape of the thing — architecture, interfaces, and the tradeoffs that are expensive to reverse later.",
    lede: "Design is where you spend judgment instead of time. The goal isn't a perfect architecture, it's one whose weak points you chose on purpose.",
    tags: ["Architecture", "Interfaces", "Tradeoffs"],
    body: [
      "Every design is a bet on which parts of the system will need to change later and which won't. Get that bet right and the codebase bends where you need it to. Get it wrong and every future feature fights the original decisions.",
      "The discipline here is naming the tradeoff out loud, not hiding it. 'We're optimizing for read speed over write flexibility because reads outnumber writes 40 to 1' is a design decision. A diagram with no rationale attached is just a picture.",
    ],
    heading: "What good design decisions have in common",
    list: [
      "A stated reason, not just a stated shape",
      "A clear boundary between what's stable and what's expected to move",
      "An honest account of what gets harder as a result",
      "Enough detail that implementation doesn't require re-deciding it",
    ],
  },
  {
    slug: "implementation",
    n: "04",
    title: "Implementation",
    accent: "#3F7D4F",
    readTime: "3 min read",
    excerpt:
      "Where the design meets the compiler. The stage everyone associates with 'building,' and the one that most depends on the others going well.",
    lede: "Implementation is often judged as if it happens in isolation. It doesn't — it's the stage where every shortcut taken earlier either pays off or comes due.",
    tags: ["Build", "Code review", "Velocity"],
    body: [
      "A well-run implementation phase feels almost uneventful, which is exactly the point. The interesting decisions were already made upstream; this is where they get executed carefully, in small enough increments that mistakes surface early instead of at the end.",
      "The main failure mode isn't writing bad code — it's writing a lot of code before anyone checks whether it's solving the right problem. Frequent, small feedback loops (reviews, integration, demos) matter more here than raw typing speed.",
    ],
    heading: "What keeps this stage honest",
    list: [
      "Small, reviewable increments over large silent ones",
      "Tests written alongside the code, not appended after",
      "Regular contact with the actual requirements, not just the ticket",
      "A visible trail of what changed and why",
    ],
  },
  {
    slug: "testing-integration",
    n: "05",
    title: "Testing & Integration",
    accent: "#C9A227",
    readTime: "4 min read",
    excerpt:
      "Proving the thing works — on its own, and alongside everything it now has to coexist with.",
    lede: "Testing isn't the stage where you find out if the work was good. It's the stage where you find out if your assumptions about 'done' matched reality.",
    tags: ["QA", "Integration", "Regression"],
    body: [
      "Unit tests confirm a piece behaves the way its author expected. Integration testing is more humbling — it confirms whether that expectation survives contact with everything else the system depends on. Most production incidents live in that gap.",
      "The teams that get this right treat testing as a design constraint from day one, not a gate at the end. The ones that don't tend to discover their architecture's weak seams under the worst possible conditions: in production, under load, right before a deadline.",
    ],
    heading: "What this stage is actually checking",
    list: [
      "Does the feature do what was specified, including at the edges",
      "Does it break anything that used to work",
      "Does it hold up under realistic load and realistic data",
      "Can someone else reproduce a failure from the report alone",
    ],
  },
  {
    slug: "maintenance",
    n: "06",
    title: "Maintenance",
    accent: "#C9702F",
    readTime: "3 min read",
    excerpt:
      "The stage that outlasts all the others — where most of a system's actual lifetime, and cost, is spent.",
    lede: "Shipping is the beginning of a system's life, not the end of the project. Maintenance is where most of the total cost of software actually gets spent.",
    tags: ["Support", "Iteration", "Technical debt"],
    body: [
      "Nobody plans a celebration for maintenance, but it's the stage that determines whether everything before it was worth doing. Bug fixes, dependency updates, and the slow renegotiation of decisions made under different assumptions — all of it lives here.",
      "Treating maintenance as a lesser activity than 'real' development is how technical debt compounds unnoticed. The healthiest systems are the ones where maintenance was budgeted for from planning onward, not discovered as a surprise six months after launch.",
    ],
    heading: "What sustainable maintenance looks like",
    list: [
      "Time budgeted for it before it's urgently needed",
      "Dependencies and infrastructure kept current on a schedule, not a crisis",
      "A feedback loop from real usage back into the next planning cycle",
      "Debt that's tracked and paid down, not just accumulated",
    ],
  },
];

export function getAllStages(): Stage[] {
  return stages;
}

export function getStageBySlug(slug: string): Stage | undefined {
  return stages.find((s) => s.slug === slug);
}

export function getAdjacentStages(slug: string): {
  prev: Stage | null;
  next: Stage | null;
} {
  const i = stages.findIndex((s) => s.slug === slug);
  return {
    prev: i > 0 ? stages[i - 1] : null,
    next: i >= 0 && i < stages.length - 1 ? stages[i + 1] : null,
  };
}