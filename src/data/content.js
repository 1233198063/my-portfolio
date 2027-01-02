// All site copy lives here so it can be edited without touching components.
// Facts (roles, dates, metrics, publication) come from the resume. Metrics the
// resume marks as approximate are labelled "approx." on the page.
//
// Each featured project is also a case study at #/work/<id>, told as
// Problem → Design → Engineering → Impact. The case-study prose is a first draft
// written from the resume facts: edit it in your own voice before publishing.
//
// Images: put files in public/ and reference them without a leading slash, e.g.
// cover: { src: "work/ai-crm-cover.jpg", alt: "…" }. Until a project has a cover,
// its live demo (drawn in code, sample data) stands in as the product visual.

// Springer paper this platform's OCR pipeline contributed to (also shown under About).
const PAPER_DOI = "10.1007/978-981-92-1546-1_29";

export const profile = {
  name: "Yuexin (Olivia) Li",
  preferredName: "Olivia",
  // Put the PDF at public/resume.pdf; the hero's Resume button links to it.
  resume: "resume.pdf",
  role: "Design Engineer",
  discipline: "Full-stack · AI product UI",
  location: "San Jose, CA",
  timeZone: "America/Los_Angeles", // the contact section shows the local time here
  // Pencilled in the hero's corner: what's on the desk right now. Change it whenever it does.
  now: "painting 沙糖橘",
  email: "yuexinli1203@gmail.com",
  github: "https://github.com/1233198063",
  linkedin: "https://www.linkedin.com/in/yuexin-li-317401251/",
};

// The hero's introduction. (Design principles live in the case studies that show them.)
export const manifesto = {
  lede:
    "Based in San Jose, I build creative tools, 3D interfaces, and AI-powered products. I’m especially drawn to the little details that make software feel good to use.",
};

// The hero's sticker bag: what I'm good at, one sticker each. Hovering shows `label`;
// taking a sticker out of the bag shows the rest. `preview` is a real screenshot in public/
// ({ src, alt, caption }) or a project whose live demo stands in ({ project: "<id>" }).
export const stickers = [
  {
    id: "room",
    label: "3D & creative",
    title: "3D & Creative Engineering",
    body: "I built a browser-based room planner where users can arrange furniture, check clearances, and switch between 2D and 3D views.",
    cta: { label: "Explore Room Atelier", href: "https://1233198063.github.io/room-atelier/", external: true },
    preview: { src: "work/room-atelier-editor.jpg", alt: "Room Atelier editor showing a furnished bedroom in 3D with a layout check panel", caption: "Room Atelier, the live editor" },
  },
  {
    id: "ai",
    label: "AI products",
    title: "AI Product Engineering",
    body: "I build AI features people can trust: a context-aware CRM assistant, used by 6 client organizations, that knows the page you are on and answers in cards and actions to approve.",
    cta: { label: "Explore the CRM walkthrough", href: "https://1233198063.github.io/my-portfolio/crm-walkthrough/", external: true },
    preview: { src: "work/ai-crm-suggestions.jpg", alt: "Suggested updates from emails and calls, each quoting its source, waiting for a person to accept or dismiss", caption: "AI suggestions wait for a person · sample data" },
  },
  {
    id: "code",
    label: "Design × code",
    title: "Design Engineering",
    body: "I prototype in code, so type, spacing, motion and state ship the way they were designed instead of getting lost in handoff. This site is built the same way.",
    cta: { label: "Read the case studies", href: "#work" },
  },
  {
    id: "research",
    label: "Research",
    title: "From Research to Product",
    body: "My M.S. visual-attention research became a platform adopted by 18 retailers, and a paper published by Springer Nature.",
    cta: { label: "Explore the retail platform", href: "#/work/image-analysis" },
    preview: { project: "image-analysis", caption: "Working miniature · sample data" },
  },
  {
    id: "journal",
    label: "Made by hand",
    title: "Made by Hand",
    body: "Journaling, painting, photography and calligraphy keep my eye on rhythm, spacing and light, and they are where most of my palettes start.",
    cta: { label: "Visit the studio", href: "#studio" },
  },
  {
    id: "safety",
    label: "Careful AI",
    title: "Responsible AI",
    body: "LLM-written SQL runs behind an AST allowlist, tenant scoping and read-only access, and AI-written code passes a 120-case eval before it ships.",
    cta: { label: "See it in the AI CRM case study", href: "#/work/ai-crm" },
  },
];

export const navItems = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "studio", label: "Studio" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const featuredProjects = [
  {
    id: "ai-crm",
    sticker: "ai", // the bag sticker that stands for it (see Sticker.js)
    visual: "workspace",
    title: "AI-Powered CRM",
    org: "Blackwave Services",
    period: "Feb. 2026 – Present",
    role: "Software Engineer · owned the React/TypeScript frontend and full-stack AI features",
    stack: "React, TypeScript, TanStack Query, Node.js, SSE, PostgreSQL, Playwright",
    tagline: "A context-aware assistant that knows which page you are on.",
    summary:
      "A multi-tenant CRM used by 6 client organizations, where an AI assistant reads the page you are on and your browsing history, then answers with cards, dashboards or actions to approve.",
    stats: [
      { value: "4 days", label: "to onboard a new client, down from 3 weeks" },
      { value: "240 ms", label: "p75 filter-to-render, down from 620 ms" },
    ],
    href: "https://1233198063.github.io/my-portfolio/crm-walkthrough/",
    linkLabel: "Interactive walkthrough · sample data",
    cover: {
      src: "work/ai-crm-dashboard.jpg",
      alt: "Support overview dashboard in the CRM: suggested cards, filters, ticket metrics and a priority trend chart",
      caption: "The support dashboard in the interactive walkthrough. Sample data.",
    },
    problem: {
      lead: "Six client organizations, one codebase, and an assistant that has to answer about the exact record in front of you.",
      points: [
        "Reports were static, so a new question meant a request to a data engineer that took hours.",
        "Each client had its own fields and page layouts, and onboarding a new one took 3 weeks.",
        "Letting an LLM write SQL against shared, multi-tenant data is a prompt-injection risk by default.",
      ],
    },
    principle: {
      name: "Clarity first",
      body: "An assistant that can change data has to be readable before it is clever. It never acts on its own: each action it proposes waits for a person to approve, regenerate or cancel it.",
      tryIt: "In the demo, pick a request, then approve or regenerate the drafted action.",
    },
    design: {
      lead: "The assistant answers in the product’s own vocabulary — cards, dashboards and actions — and a person stays in the loop for anything it proposes to do.",
      points: [
        { title: "Answers as cards", body: "A question becomes a typed card or a dashboard the user can keep, drag and resize, instead of a wall of chat text." },
        { title: "Approve before it acts", body: "Actions the assistant proposes wait for approval; the user can approve, regenerate or cancel." },
        { title: "Context without asking", body: "The assistant already knows the current page and recent history, so “this account” means the one on screen." },
      ],
    },
    engineering: {
      lead: "Most of the work was making the AI path fast, resumable and safe, and making one UI serve six different clients.",
      architecture: {
        caption: "Request path for one assistant question. Select a step to see what it does.",
        stages: [
          { label: "Browser", nodes: [{ title: "Page + history context", detail: "Every question is sent with the page the user is on and their recent browsing history, so references like “this deal” resolve without a follow-up." }] },
          { label: "Node.js API", nodes: [{ title: "Assistant API", detail: "I co-designed the API so page and browsing-history context travel with each request." }] },
          { label: "LLM", nodes: [{ title: "Typed query spec", detail: "The model extracts metrics, filters and date ranges into a typed spec instead of free text, which is what lets the answer render as a card." }] },
          { label: "Guardrails", nodes: [{ title: "AST allowlist + scoping", detail: "For open-ended questions the LLM may write SQL. It is checked against an AST allowlist, then scoped to the tenant and the user’s role." }] },
          { label: "PostgreSQL", nodes: [{ title: "Read-only execution", detail: "Generated queries run read-only, so even an allowed query cannot change data." }] },
          { label: "Browser", nodes: [{ title: "Resumable SSE → cards", detail: "Output streams over a resumable SSE connection into 8 lazy-loaded typed card renderers. 200 forced disconnects caused no lost or duplicated output." }] },
        ],
      },
      decisions: [
        { title: "Schema-driven UI instead of per-client forks", context: "Each client’s fields and page layouts render from versioned config on one shared codebase.", result: "New-client onboarding went from 3 weeks to 4 days." },
        { title: "Selector-level subscriptions on scoped query caches", context: "Scoped TanStack Query caches with selector-level subscriptions mean a filter change re-renders only the cards it affects.", result: "p75 filter-to-render fell from 620 to 240 ms on a 12-card benchmark." },
        { title: "Lazy, typed card renderers", context: "Card types load on demand through 8 typed renderers rather than shipping in the main bundle.", result: "Card configurations grew from 12 to 100+ with no initial-bundle growth." },
        { title: "An eval gate for AI-written changes", context: "Changes from AI coding agents pass a 120-case Playwright eval of the assistant’s authorization and tool use before they ship.", result: "My median spec-to-production time halved." },
      ],
    },
    impact: {
      stats: [
        { value: "6", label: "client organizations on one shared codebase" },
        { value: "4 days", label: "to onboard a new client, down from 3 weeks" },
        { value: "240 ms", label: "p75 filter-to-render, down from 620 ms" },
        { value: "100+", label: "card configurations, up from 12" },
      ],
      outcomes: [
        "Data questions that used to be hours-long requests to a data engineer now take under 5 minutes in chat.",
        "200 forced disconnects caused no lost or duplicated assistant output.",
      ],
    },
  },
  {
    id: "career-map",
    visual: "map",
    sticker: "map",
    title: "Interactive Career Path Map",
    org: "Talentix Solutions Inc.",
    period: "Nov. 2025 – Jan. 2026",
    role: "Applied AI Front-End Engineer Intern",
    stack: "React, Next.js, TypeScript, Tailwind CSS, REST APIs",
    tagline: "A map for a career, not a list of job titles.",
    summary:
      "Built for an AI-powered clinician career platform: an interactive map that helps people explore career paths, spot skill gaps and get personalized next steps.",
    stats: [],
    href: null,
    cover: {
      visual: "career-path",
      caption: "From one role, three kinds of move: step up, move across or switch track. The highlighted route climbs to a director role. Redrawn from the product's design.",
    },
    problem: {
      lead: "Career options are a web of connected roles, and a flat list hides how one role leads to the next.",
      points: [
        "People needed to see where they are, where a path goes, and which skills stand between them and a role.",
        "The experience had to work as well on a phone as on a desktop.",
      ],
    },
    principle: {
      name: "Motion with meaning",
      body: "The animation is the explanation. When you choose a stop, the route draws itself from where you were to where you are going, so a change of position is something you see rather than a panel that swaps. Going back replays that history instead of resetting it.",
      tryIt: "In the demo, pick a stop further along the route, then press Back.",
    },
    design: {
      lead: "A map metaphor: roles are stops on a route, and moving along it shows what changes.",
      points: [
        { title: "Animated navigation", body: "The route draws itself to the stop you choose, so the change of position is visible, not just a new panel." },
        { title: "A way back", body: "History-based state recovery means going back returns you to where you were." },
        { title: "Detail on demand", body: "Role workflows expand in place, on desktop and mobile alike." },
      ],
    },
    engineering: {
      lead: "I turned product requirements and Figma designs into shipped React experiences, including the map and the sign-up flow.",
      architecture: {
        caption: "How a step on the map is handled. Select a step to see what it does.",
        stages: [
          { label: "Design", nodes: [{ title: "Figma + requirements", detail: "Product requirements and Figma designs were translated directly into interactive React components." }] },
          { label: "UI", nodes: [{ title: "Map + role workflows", detail: "React, Next.js and Tailwind CSS: animated navigation between stops and expandable role workflows across breakpoints." }] },
          { label: "State", nodes: [{ title: "History stack", detail: "Each move is kept in a history, so Back restores the previous stop and its state." }] },
          { label: "Data", nodes: [{ title: "REST APIs", detail: "Roles, paths and next-step guidance come from the platform’s REST APIs." }] },
        ],
      },
      decisions: [
        { title: "History-based state recovery", context: "Exploration is non-linear, so navigation keeps a history rather than a single current position.", result: "Back lands on the previous stop, which the demo reproduces." },
        { title: "An 8-step onboarding flow, end to end", context: "Email/password authentication, real-time validation, password recovery and edge-case handling across responsive layouts.", result: "One consistent flow from sign-up to a first personalized path." },
        { title: "AI-assisted, human-reviewed", context: "Used Claude with MCP-connected workflows for prototyping, refactoring, debugging and edge-case analysis.", result: "Generated code was reviewed before production integration." },
      ],
    },
    impact: {
      stats: [],
      outcomes: [
        "Shipped the interactive Career Path Map with animated navigation, state recovery and expandable role workflows.",
        "Shipped the 8-step authentication and onboarding flow across desktop and mobile.",
      ],
    },
  },
  {
    id: "image-analysis",
    visual: "analysis",
    sticker: "research",
    title: "Retail Visual Analysis Platform",
    org: "SiriusMindShare",
    period: "Feb. 2025 – Feb. 2026",
    role: "Data Scientist Intern → Software Engineering Intern",
    stack: "React, TypeScript, FastAPI, MySQL, AWS S3 / SQS, Python, OpenCV",
    tagline: "From a research paper to a tool retailers use.",
    summary:
      "Productized from my M.S. visual-attention research: a platform that turns store photos and walkthrough videos into shelf and signage recommendations.",
    stats: [
      { value: "18", label: "retailers adopted the platform" },
      { value: "~70%", label: "less manual analysis for their teams (approx.)" },
    ],
    href: `https://doi.org/${PAPER_DOI}`,
    linkLabel: "Read the related paper",
    // The drawn store is an illustration. To show the real thing, add photos and their
    // attention maps: images: { before: { scene, heat }, after: { scene, heat } }.
    cover: {
      visual: "attention",
      caption: "Drag to compare a display before and after, with predicted attention on top. Illustration with sample data.",
    },
    problem: {
      lead: "Retail teams judged shelves and signage by walking the store and looking. It was slow, and hard to compare.",
      points: [
        "Store photos and walkthrough videos arrive in large, spiky batches.",
        "A recommendation is only useful if the team can see the evidence behind it.",
        "One corrupt video should not cost a whole batch of finished work.",
      ],
    },
    design: {
      lead: "A review workspace where every recommendation points back at the image region that produced it.",
      points: [
        { title: "Layered evidence", body: "OCR boxes, product regions and predicted-attention heatmaps layer over store photos and video keyframes on a timeline." },
        { title: "Before / after", body: "Synchronized before/after and cross-store comparisons of versioned analyses, so a team can verify each display change." },
        { title: "Start before it finishes", body: "Live per-asset status lets reviewers open finished assets while the rest keep processing." },
      ],
    },
    engineering: {
      lead: "A pipeline built to absorb spikes and to fail one asset at a time.",
      architecture: {
        caption: "Path of one uploaded asset. Select a step to see what it does.",
        stages: [
          { label: "Browser", nodes: [{ title: "Resumable direct upload", detail: "Files upload directly to S3 and resume after an interruption." }] },
          { label: "AWS SQS", nodes: [{ title: "Upload buffer", detail: "An SQS queue absorbs upload spikes before frame extraction, OCR and visual analysis." }] },
          { label: "Python / OpenCV", nodes: [{ title: "Frames → OCR → attention", detail: "Drops blurry and duplicate frames, reads signage text, and scores visibility and clutter from attention maps." }] },
          { label: "FastAPI / MySQL", nodes: [{ title: "Per-asset state machine", detail: "Each asset has its own state with partial results and per-stage retries, so one bad video doesn’t fail the batch and finished work isn’t rerun." }] },
          { label: "Browser", nodes: [{ title: "SSE → review workspace", detail: "Progress streams to the UI over SSE; virtualization and on-demand loading keep large batches responsive." }] },
        ],
      },
      decisions: [
        { title: "A queue between upload and processing", context: "Uploads arrive in bursts; processing is slow and steady. SQS decouples the two.", result: "Upload spikes are absorbed before they reach the processing stages." },
        { title: "State per asset, not per batch", context: "A FastAPI/MySQL state machine tracks each asset through each stage, with partial results and per-stage retries.", result: "One bad video doesn’t fail the batch, and finished work isn’t rerun." },
        { title: "Evidence-linked recommendations", context: "Every recommendation is linked to the image region behind it.", result: "Teams can verify each display change instead of taking it on trust." },
      ],
    },
    impact: {
      stats: [
        { value: "18", label: "retailers adopted the platform" },
        { value: "~70%", label: "less manual analysis for their teams (approx.)" },
      ],
      outcomes: [
        "Co-authored an ICMLSC 2026 paper on the method, published by Springer Nature.",
      ],
    },
  },
  {
    id: "room-atelier",
    sticker: "room",
    visual: "room",
    title: "Room Atelier",
    org: "Personal project",
    period: "Oct. 2026 – Present",
    role: "Solo · design and engineering",
    stack: "React, TypeScript, Three.js, React Three Fiber, Zustand, Claude API, Vitest",
    tagline: "A small CAD tool that turns into a warm room.",
    summary:
      "A browser-based 3D room planner. In Edit mode it works like a small CAD tool, with real dimensions, snapping and live clearances; in Preview the panels fall away and the light turns warm.",
    stats: [
      { value: "39", label: "furniture types built from code, correct at any size" },
      { value: "636", label: "unit tests on geometry, parsing and layout rules" },
    ],
    href: "https://1233198063.github.io/room-atelier/",
    linkLabel: "Open the live editor",
    cover: {
      src: "work/room-atelier-preview-mode.jpg",
      alt: "Room Atelier in Preview mode: a bedroom with oak furniture, a bed, a desk and a plant, in warm light",
      caption: "Preview mode in the live editor: the panels fall away and the light turns warm.",
    },
    sourceHref: "https://github.com/1233198063/room-atelier",
    problem: {
      lead: "Room planners tend to be either precise and cold, or pretty and vague. I wanted one that is honest about centimetres and still feels like a home.",
      points: [
        "Furniture has to be the right size, and the plan has to say when something doesn’t fit.",
        "Drawing a room from scratch is tedious when a floor-plan image already exists.",
      ],
    },
    principle: {
      name: "Accessible by default",
      body: "A planner shouldn’t need a mouse. Every piece of furniture can be focused and moved with the arrow keys, each one is announced with its size, and the layout check reports problems in words and measurements, such as “Chair blocks the door swing by 30 cm”, not only as a red outline.",
      tryIt: "In the demo, press Tab to reach a piece of furniture, then move it with the arrow keys.",
    },
    design: {
      lead: "Two modes over the same data: Edit is a precise tool, Preview is a lit room.",
      points: [
        { title: "Edit: a small CAD tool", body: "Real dimensions, grid and wall snapping, dimension lines and live clearances." },
        { title: "Preview: the panels fall away", body: "The same boxes become a lit 3D room and the light turns warm." },
        { title: "Units people actually type", body: "mm, cm, m and ft-in, parsing input like 5′6″, 1.2m or 120+35, in a full Chinese/English UI." },
      ],
    },
    engineering: {
      lead: "One source of truth, geometry you can test, and an AI import that still works without the AI.",
      architecture: {
        caption: "Every way of editing goes through the same store. Select a step to see what it does.",
        stages: [
          {
            label: "Inputs",
            nodes: [
              { title: "3D drag · typed values · SVG plan", detail: "Dragging in 3D, typing a coordinate and editing the SVG plan all go through the same action." },
              { title: "Floor-plan import", detail: "Claude reads rooms, printed sizes, doors and windows from an image, then each room snaps onto the wall faces found in it. A local wall reader takes over without an API key." },
            ],
          },
          { label: "Zustand store", nodes: [{ title: "Single source of truth", detail: "One store holds the building, with undo/redo and cross-tab-safe autosave." }] },
          { label: "Rules", nodes: [{ title: "Layout check", detail: "Flags overlaps, blocked door swings and doors with no room to open, each with measured numbers, using a separating axis test and 2D ray casts." }] },
          { label: "Views", nodes: [{ title: "Three.js scene + SVG plan", detail: "React Three Fiber renders the 3D room and the SVG plan renders the same data in 2D, across multi-room buildings with levels, roofs and custom joins." }] },
        ],
      },
      decisions: [
        { title: "Every edit is the same action", context: "3D drag, typed coordinates and the SVG plan don’t each own state; they all update one Zustand store.", result: "Undo/redo and autosave behave the same however something was moved." },
        { title: "Furniture as code, not meshes", context: "39 furniture types are generated from their dimensions.", result: "Every piece stays correct at any size." },
        { title: "Geometry under test", context: "Collision, parsing and layout rules are covered by unit tests.", result: "636 unit tests on geometry, parsing and layout rules." },
      ],
    },
    impact: {
      stats: [
        { value: "39", label: "furniture types built from code" },
        { value: "636", label: "unit tests on geometry, parsing and layout rules" },
      ],
      outcomes: [
        "Floor-plan import works with Claude, and without an API key through the local wall reader.",
        "A full Chinese/English UI with mm, cm, m and ft-in units.",
      ],
    },
  },
];

// Generic stops for the interactive map demo. They mirror what the platform
// does (explore paths, identify skill gaps, personalized next steps) and
// deliberately contain no real role names or product data.
export const careerMapStops = [
  { label: "Start", text: "Begin from where you are today." },
  { label: "Explore", text: "Browse roles and see how career paths connect." },
  { label: "Skill gaps", text: "Compare your skills with what a role asks for." },
  { label: "Next step", text: "Get personalized guidance on what to do next." },
  { label: "Goal", text: "The role you are working toward." },
];

export const experience = [
  {
    company: "Blackwave Services",
    role: "Software Engineer",
    period: "Feb. 2026 – Present",
    location: "San Jose, CA",
    stack: "React, TypeScript, TanStack Query, Node.js, PostgreSQL, SSE, Playwright",
    summary:
      "At an early-stage startup, owned the React/TypeScript frontend and full-stack AI features of a multi-tenant CRM used by 6 client organizations, where a context-aware LLM resolves each question against the user’s current page and browsing history, then turns it into cards, dashboards, or actions to approve.",
    achievements: [
      "Replaced static reports with a drag-and-resize dashboard builder, expanding the AI assistant’s card configurations from 12 to 100+ via 8 lazy-loaded typed renderers with no initial-bundle growth.",
      "Designed a schema-driven React UI layer that renders each client’s fields and page layouts from versioned config on one shared codebase, cutting new-client onboarding from 3 weeks to 4 days.",
      "Cut p75 filter-to-render from 620 to 240 ms (12-card benchmark) with selector-level subscriptions on scoped TanStack Query caches, so a filter change re-renders only the affected cards.",
      "Built the assistant’s resumable SSE stream and co-designed its Node.js API to carry page and browsing-history context; 200 forced disconnects caused no lost or duplicated output.",
      "Made CRM data queryable by chat: the LLM extracts metrics, filters, and date ranges into a typed query spec rendered as cards, cutting data-engineer requests from hours to under 5 minutes.",
      "Hardened LLM-written SQL for open-ended questions against prompt injection with AST allowlisting, tenant/role scoping, and read-only PostgreSQL execution.",
      "Halved my median spec-to-production time with AI coding agents, gating their changes behind a 120-case Playwright AI eval of the CRM assistant’s authorization and tool use.",
    ],
  },
  {
    company: "Talentix Solutions Inc.",
    role: "Applied AI Front-End Engineer Intern",
    period: "Nov. 2025 – Jan. 2026",
    location: "Fremont, CA",
    stack: "Next.js, REST APIs, MCP",
    achievements: [
      "Shipped user-facing features for an AI-powered clinician career platform, translating product requirements and Figma designs into interactive React experiences that helped users explore career paths, identify skill gaps, and receive personalized next-step guidance.",
      "Built an interactive Career Path Map with React, Next.js, TypeScript, Tailwind CSS, and REST APIs, including animated navigation, history-based state recovery, and expandable role workflows across desktop and mobile.",
      "Owned an 8-step authentication and onboarding flow with email/password authentication, real-time validation, password recovery, and edge-case handling across responsive experiences.",
      "Used Claude with MCP-connected development workflows for rapid prototyping, code generation, refactoring, debugging, and edge-case analysis while reviewing generated code before production integration.",
    ],
  },
  {
    company: "SiriusMindShare",
    role: "Data Scientist Intern → Software Engineering Intern",
    period: "Feb. 2025 – Feb. 2026",
    location: "San Jose, CA",
    stack: "React, TypeScript, FastAPI, MySQL, AWS S3/SQS, Python, OpenCV",
    summary:
      "Productized my M.S. visual-attention research into a platform that turns store photos and videos into shelf and signage recommendations; adopted by 18 retailers, it cut their manual analysis by approximately 70%.",
    achievements: [
      "Shipped a React/TypeScript review workspace that layers OCR boxes, product regions, and predicted-attention heatmaps over store photos and walkthrough-video keyframes on a timeline.",
      "Linked every recommendation to the image region behind it and designed synchronized before/after and cross-store comparisons of versioned analyses, so teams could verify each display change.",
      "Kept large media batches responsive with virtualization and on-demand loading, and surfaced live per-asset status so reviewers could start on finished assets while the rest kept processing.",
      "Engineered resumable direct uploads to S3 and an SQS queue that absorbed upload spikes before frame extraction, OCR, and visual analysis, streaming progress to the UI over SSE.",
      "Modeled a per-asset processing state machine in FastAPI/MySQL with partial results and per-stage retries, so one bad video didn’t fail the batch and finished work wasn’t rerun.",
      "Developed a Python/OpenCV/OCR pipeline that drops blurry and duplicate frames, reads signage text, and scores visibility and clutter from attention maps; co-authored an ICMLSC 2026 paper.",
    ],
  },
];

export const education = {
  school: "Northeastern University",
  degree: "M.S. Information Systems",
  gpa: "GPA 3.96 / 4.00",
  graduated: "Graduated Dec. 2024",
  location: "San Jose, CA",
};

export const publication = {
  authors: "Yuexin Li et al.",
  title:
    "How Stylize Transfer Enhances the Visibility of Storefronts with Modified Attention",
  venue:
    "Machine Learning and Soft Computing: ICMLSC 2026 Revised Selected Papers, Springer Nature, CCIS 2948, pp. 349–361",
  doi: PAPER_DOI,
};

export const about = {
  intro:
    "I sit between design and engineering. I like to prototype in code, so the details that usually get lost in handoff — type, spacing, motion and state — are the details that ship.",
  // Kept short on purpose: the case studies show the tools in use.
  skills: [
    { label: "Frontend", items: "TypeScript, React, Next.js, TanStack Query, Redux Toolkit, Tailwind CSS, Three.js, Figma" },
    { label: "Backend & data", items: "Node.js, FastAPI, PostgreSQL, MySQL, Redis, REST, GraphQL, SSE, WebSockets" },
    { label: "AI & vision", items: "Anthropic / OpenAI APIs, tool calling, structured outputs, text-to-SQL, evals, OpenCV, OCR" },
    { label: "Quality & infra", items: "Playwright, Vitest, Jest, Testing Library, AWS S3/SQS, Docker, Terraform, GitHub Actions" },
  ],
};

// The studio, "Made by hand": real work, not a description of it.
// To add a piece: put the photo in public/studio/ and list it in that practice's `images`,
// e.g. images: [{ src: "studio/shatangju.jpg", alt: "Watercolour of a sugar mandarin", caption: "沙糖橘, watercolour, 2026" }].
// Until then the practice is listed in a one-line preview, with `awaiting` saying what's coming.
export const studio = {
  intro:
    "Most of my eye for rhythm, spacing and light was trained away from the screen. This is where that work lives.",
  practices: [
    {
      id: "painting",
      zh: "绘画",
      en: "Painting",
      awaiting: "沙糖橘 · a watercolour",
      images: [
        {
          src: "studio/painting-summer-watermelon.jpg",
          alt: "Framed Chinese brush painting of two watermelon slices and small orange fruit, with the character 夏 (summer) and a red seal",
          caption: "夏, “Summer.” Ink and colour on rice paper.",
        },
      ],
    },
    {
      id: "journal",
      zh: "手账",
      en: "Journaling",
      awaiting: "a spread from my journal",
      images: [],
    },
    {
      id: "photography",
      zh: "摄影",
      en: "Photography",
      awaiting: "a photograph",
      images: [],
    },
    {
      id: "calligraphy",
      zh: "书法",
      en: "Calligraphy",
      awaiting: "a piece of calligraphy",
      images: [
        {
          src: "studio/calligraphy-tianxia-damei.jpg",
          alt: "Calligraphy of 天下大美 in regular script on rice paper, signed and sealed in red",
          caption: "天下大美, “the great beauty of the world.” Regular script, ink on rice paper.",
        },
        { src: "studio/calligraphy-zizai.jpg", alt: "自在 (at ease), framed, on paper flecked with gold" },
        { src: "studio/calligraphy-xiaoyin.jpg", alt: "Two framed versions of 小隐 (a quiet retreat), held side by side" },
        { src: "studio/calligraphy-xile-bookmarks.jpg", alt: "Two bookmarks reading 喜樂 (joy), with tassels" },
      ],
    },
  ],
};

// Earlier learning projects, kept live but out of the main showcase.
export const archive = [
  {
    title: "COVILLA Vacation Website",
    tech: "JavaScript",
    href: "https://1233198063.github.io/vacation-web/",
  },
  {
    title: "Weather API Platform",
    tech: "HTML / CSS",
    href: "https://1233198063.github.io/Weather-API-Platform/",
  },
  {
    title: "Online Eyewear Shop",
    tech: "Node.js, Firebase, Redux",
    href: "https://1233198063.github.io/online-shopping-web/",
  },
];
