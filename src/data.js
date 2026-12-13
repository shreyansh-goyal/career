// All site content lives here. Edit this file to update the site.
// Project images: put a file in public/projects/ and set `image` to "/projects/<name>.png".
// Live demos: set `demo` to the URL. Empty values are hidden on the page.

export const person = {
  name: 'Shreyansh Goyal',
  role: 'Full stack developer',
  location: 'New Delhi, India',
  email: 'shreyanshgoyal90@gmail.com',
  intro:
    'I build fast, well-structured web apps end to end, from Angular and React frontends to Node.js services, and lately LLM tools that show their sources. Five years in, currently a Consultant at Deloitte.',
  links: {
    linkedin: 'https://www.linkedin.com/in/alwaysunny/',
    github: 'https://github.com/shreyansh-goyal',
    medium: 'https://medium.com/@shreyanshgoyal90',
  },
};

export const projects = [
  {
    slug: 'ouch',
    name: 'Ouch',
    tagline: 'When the datacenter goes down, the client’s credit settles itself.',
    why: 'SLA credits are usually worked out by hand from contracts nobody rereads. In Ouch, AI reads each contract into rules but asks instead of guessing, plain code does the maths, a person approves, and the credit lands on the next Stripe invoice.',
    did: [
      'Contract agent on OpenAI structured outputs: every field may be "not stated", and each gap, ambiguity or Stripe mismatch becomes a question card that must be answered before the rules are saved.',
      'Credit calculation as a pure, tested function: outages clipped to the month, maintenance windows across time zones, minimum outage length, tiered or per-hour rules, caps, and base or metered usage charges.',
      'Stripe Billing end to end: approval adds a negative invoice item, signed webhooks track the invoice to paid, and test clocks close a month on demand.',
      'A datacenter simulator that takes servers down live, a client portal with uptime reports, and one Railway service that serves both the API and the React app.',
    ],
    stack: ['Node.js', 'React', 'MongoDB', 'OpenAI', 'Stripe Billing', 'Railway'],
    image: '',
    video: '/projects/ouch.mp4',
    demo: '',
    code: 'https://github.com/shreyansh-goyal/Ouch',
  },
  {
    slug: 'footnote',
    name: 'Footnote',
    tagline: 'Ask your notes a question. Get an answer with its sources.',
    why: 'Most chat-with-your-docs tools sound confident even when they are guessing. Footnote won’t answer without citing the exact note it used, so every answer can be checked in one click.',
    did: [
      'Built the retrieval pipeline: split Obsidian notes into chunks, embed them, and fetch the most relevant ones for each question.',
      'Prompted the LLM to back each claim with a numbered footnote that links to the source note.',
      'Packaged it as a small Python project with uv, ready for other people’s articles as the next step.',
    ],
    stack: ['Python', 'RAG', 'Embeddings', 'LLM API', 'uv'],
    image: '',
    demo: '',
    code: 'https://github.com/shreyansh-goyal/footnote',
  },
  {
    slug: 'geofence',
    name: 'Geofence Alert System',
    tagline: 'Draw a zone on a map and know the instant a vehicle crosses it.',
    why: 'Real-time, spatial and full stack in one project: a vehicle reports its position, the database decides which zones it is inside, and an alert reaches every open dashboard without a refresh.',
    did: [
      'React dashboard with Leaflet: draw geofences, place vehicles and watch entries and exits live.',
      'Go API that detects entries and exits with a PostGIS point-in-polygon query on a spatial index.',
      'Live alerts over WebSocket with auto-reconnect, plus rate limiting, pagination, API-key auth and tests.',
      'Docker Compose for one-command setup, decision records for every major design choice, deployed on Vercel and Render.',
    ],
    stack: ['React', 'Leaflet', 'Go', 'PostGIS', 'WebSocket', 'Docker'],
    image: '',
    demo: 'https://geofence-alert-system-green.vercel.app',
    code: 'https://github.com/shreyansh-goyal/geofence-alert-system',
  },
  {
    slug: 'job-tracker',
    name: 'Job Application Tracker',
    tagline: 'A small API built the way production backends are built.',
    why: 'The features are simple on purpose. The point is everything around them: security, caching, rate limits that hold across servers, logging, containers and CI/CD.',
    did: [
      'JWT auth with refresh tokens, bcrypt hashing and Joi validation on every route.',
      'Helmet, CORS, compression and Redis-backed rate limiting.',
      'Docker Compose, GitHub Actions CI/CD, Swagger docs, Winston and Morgan logging, health checks and observability.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Docker', 'GitHub Actions'],
    image: '',
    demo: '',
    code: 'https://github.com/shreyansh-goyal/Job-Application-Tracker',
  },
  {
    slug: 'fast-n-speedy',
    name: 'Fast-N-Speedy',
    tagline: 'A food-delivery MVP with three apps that stay in sync.',
    why: 'Customers, the admin and delivery partners each get their own app, and an order has to move between all three in real time.',
    did: [
      'User app: nearby restaurants, search, ordering, ratings and live order tracking.',
      'Admin panel to register restaurants and delivery partners and control parts of the UI from data.',
      'Fully modular Angular build with lazy loading, so each part of the app loads only when someone visits it.',
      'Orders pushed to delivery partners over Socket.IO.',
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.IO'],
    image: '',
    demo: '',
    code: 'https://github.com/shreyansh-goyal/Fast-N-Speedy',
  },
];

export const moreProjects = [
  {
    name: 'LinkedIn Profile Viewer',
    text: 'A LangChain agent: describe a person and it finds the best-matching LinkedIn profile.',
    code: 'https://github.com/shreyansh-goyal/Linkedin-Profile-Viewing-Agent',
  },
  {
    name: 'Clinic Management Software',
    text: 'Appointments, bills, payments and patient records for a clinic.',
    code: 'https://github.com/shreyansh-goyal/Clinic-Management-Software',
  },
];

export const articles = [
  {
    title: 'Web Workers: why moving work off the main thread isn’t always faster',
    date: 'Oct 2026',
    iso: '2026-10-30',
    url: 'https://medium.com/@shreyanshgoyal90/web-workers-why-moving-work-off-the-main-thread-isnt-always-faster-2f1da1dc3490',
    about:
      'Workers are sold as a free speed-up. This piece measures what they really cost: copying data between threads, structured cloning, and when transferable objects remove that cost. It ends with a simple rule for when offloading pays off. It draws on the performance work where I cut Total Blocking Time from 9.4 s to 0.8 s.',
  },
  {
    title: 'Sticking to webpack, part I',
    date: 'Oct 2019',
    iso: '2019-10-19',
    url: 'https://medium.com/@shreyanshgoyal90/sticking-to-webpack-part-i-14dd7f72ee23',
    about:
      'Why bundlers appeared alongside single-page apps, and what webpack actually does for you: bundling assets, building a dependency graph and splitting code.',
  },
  {
    title: 'Sticking to webpack, part II',
    date: 'Oct 2019',
    iso: '2019-10-26',
    url: 'https://medium.com/@shreyanshgoyal90/sticking-to-webpack-part-ii-3eeb53c25d96',
    about:
      'Hands-on: setting up a project from an empty folder, configuring entry and output, and producing your first bundle.',
  },
  {
    title: 'Understanding observables in Angular RxJS',
    date: 'Jun 2019',
    iso: '2019-06-24',
    url: 'https://medium.com/@shreyanshgoyal90/understanding-observables-in-angular-rxjs-b4d32993f4d6',
    about:
      'The mental model behind Angular’s data flow: observables and observers, writing a custom observable, and the map, filter and merge operators you use every day.',
  },
];

export const experience = [
  {
    company: 'Deloitte',
    role: 'Consultant',
    when: 'Aug 2024 – present',
    where: 'New Delhi',
    points: [
      'Set up the app from scratch as an Angular 18 + Nx 19 monorepo shared by web and an Electron desktop app; it grew to 100+ shared libraries.',
      'Cut Total Blocking Time from 9,400 ms to 800 ms (91%), FCP from 2.0 s to 1.1 s and LCP from 2.5 s to 1.8 s.',
      'Designed the shared state layer: four NgRx feature stores behind a facade, with module boundaries enforced by Nx ESLint rules, plus central logging.',
      'Built reliable cross-screen communication for the multi-screen Electron app.',
      'Led several end-to-end epics across 1,300+ commits, owning design, tests, SonarQube quality gates and reviews.',
    ],
    stack: ['Angular', 'Nx', 'NgRx', 'Electron', 'Jest'],
  },
  {
    company: 'Crimson AI (Enago)',
    role: 'Software Engineer',
    when: 'Apr 2022 – Jun 2024',
    where: 'Mumbai',
    points: [
      'Led frontend development for two major UI revamps, from wireframes to responsive production screens.',
      'Moved billing from postpaid to prepaid Stripe plans, with end-to-end card and UPI payment flows.',
      'Worked on serverless backends and OpenAI API integrations for AI-assisted features.',
    ],
    stack: ['Vue', 'Nuxt', 'Stripe', 'AWS Lambda', 'OpenAI'],
  },
  {
    company: 'LCX',
    role: 'Associate Software Engineer',
    when: 'Jun 2021 – Feb 2022',
    where: 'New Delhi',
    points: [
      'Built and maintained the authentication microservice: sign-up, KYC and single sign-on across platforms.',
      'Added a rate limiter to keep the system stable under high traffic.',
    ],
    stack: ['Node.js', 'Microservices'],
  },
  {
    company: 'Nagarro',
    role: 'Software intern, then Associate Software Engineer',
    when: 'Jan 2021 – Sep 2021',
    where: 'Gurugram',
    points: ['Full stack work for one of Nagarro’s major clients, with a focus on clean, testable, modular code.'],
    stack: [],
  },
  {
    company: 'Tata Power',
    role: 'Intern',
    when: 'Jun 2019 – Jul 2019',
    where: 'Delhi',
    points: ['Analysed data on millions of customers to support the e-bill campaign.'],
    stack: [],
  },
];

export const education = [
  {
    school: 'Bhagwan Parshuram Institute of Technology, GGSIPU',
    what: 'B.Tech, Computer Science Engineering',
    when: '2017 – 2021',
    note: 'CGPA 8.97 / 10. Active member of the Computer Society of India; led the campaign to build a web app for the college ERP.',
  },
  {
    school: 'Scaler',
    what: 'Full Stack Development',
    when: '2022 – 2023',
    note: '',
  },
  {
    school: 'Kendriya Vidyalaya (CBSE)',
    what: 'Class 12, Science',
    when: 'till 2017',
    note: 'Class 12: 88.2%. Class 10: CGPA 9.8 / 10.',
  },
];

export const certifications = [
  { name: 'Building AI Agents with Large Language Models', by: 'NVIDIA', when: 'Nov 2026' },
  { name: 'Building RAG Agents with LLMs', by: 'NVIDIA', when: 'Oct 2026' },
  { name: 'Claude Certified Developer – Foundations (CCDV-F)', by: 'Anthropic', when: 'Aug 2026' },
  { name: 'Claude Code 101, Claude Platform 101, Claude 101', by: 'Anthropic', when: 'Jul 2026' },
  { name: 'Become a React Developer (Nanodegree)', by: 'Udacity', when: '' },
  { name: 'MEAN Stack Development', by: 'Brain Mentors', when: '2018' },
];

export const skills = [
  ['Frontend', 'Angular, React, Redux, Vue, Nuxt, RxJS, NgRx, Electron, Web Components, Storybook, SASS'],
  ['Backend', 'Node.js, Express, REST, WebSocket, AWS Lambda, Firebase, MongoDB, Redis'],
  ['Architecture', 'Nx monorepos, micro frontends, Docker, GitHub Actions, Jest, SonarQube'],
  ['Performance', 'Web Vitals, Lighthouse, Web Workers, bundle analysis, profiling'],
  ['AI', 'RAG, LangChain, OpenAI and Claude APIs, AI agents'],
];
