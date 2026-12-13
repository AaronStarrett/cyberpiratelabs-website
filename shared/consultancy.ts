export const assessmentName = "AI & Workflow Assessment";

export const consultancyServices = [
  {
    id: "strategy",
    name: "AI strategy and advisory",
    label: "AI & workflow assessments",
    summary: "Get a clear plan for what to automate, what to fix first and what to leave alone.",
    situation: "You keep the assessment report. It maps how the work happens today and explains which changes are worth making first, so you can decide where to spend time and money.",
    deliverables: [
      "A workflow map showing who does each step, where information changes hands and where time is lost.",
      "A data review showing where records live, who has access and which gaps or inconsistencies to fix first.",
      "Recommendations ranked by likely benefit, effort and risk, with the assumptions behind cost and savings estimates. We distinguish steps ready for automation from decisions that should stay manual or require human review.",
      "A prioritized implementation roadmap with next steps, dependencies, human review points and a way to measure whether each change helps.",
    ],
  },
  {
    id: "implementation",
    name: "Implementation and automation",
    label: "Automation & integrations",
    summary: "Connect your tools, automate repeat tasks or build a custom app.",
    situation: "We agree on a fixed price, the work it covers and who will host it. We build the workflow, test it with your team and hand over the operating instructions.",
    deliverables: [
      "A working workflow, integration, internal AI assistant or custom tool, depending on the job.",
      "Tests against agreed examples, including incomplete inputs and exceptions that need a person.",
      "Documentation and a handoff covering how to run the workflow and recover when a step fails.",
    ],
  },
  {
    id: "training",
    name: "Team training and rollout",
    label: "Rollout & team training",
    summary: "Get your team ready to use and manage what we build.",
    situation: "Your staff practice the jobs they will actually do. The person approving a result learns what to check, and the person maintaining the workflow learns how to recover when a step fails.",
    deliverables: [
      "Role-based training using examples from the work your team does.",
      "A handoff guide with review points, approval responsibilities and a path for exceptions.",
      "An adoption plan that names owners and sets check-ins to see where people still need help.",
    ],
  },
  {
    id: "support",
    name: "Ongoing support and improvement",
    label: "Ongoing support",
    summary: "Get optional monitoring, fixes and improvements as your needs change.",
    situation: "Choose what you want us to monitor each month. We agree on who handles failures and which improvements the monthly fee covers.",
    deliverables: [
      "An optional monthly scope listing covered workflows, maintenance and monitoring.",
      "Agreed limits for fixes, improvements and support requests.",
      "A record of changes and a review of which improvement to tackle next.",
    ],
  },
  {
    id: "transformation",
    name: "Phased digital transformation",
    label: "Phased digital transformation",
    summary: "Improve processes and systems across teams, one phase at a time.",
    situation: "When the same issue crosses several teams, we map their handoffs together. Each phase has an owner and a measure of success, so you can review the result before deciding whether to expand.",
    deliverables: [
      "A multi-team process design with clear responsibilities across handoffs.",
      "A phased plan to keep, integrate or replace systems where the evidence supports it.",
      "Training, adoption checks and measured results for each phase before deciding whether to expand.",
    ],
  },
  {
    id: "education",
    name: "AI Education",
    label: "AI Education",
    summary: "Learn to use AI in live one-on-one, group or company sessions.",
    situation: "On the free intro call, discuss what you want to learn. If a standalone class fits, choose the format and agree on a price and date. Sessions are available virtually or in person in Indiana by arrangement.",
    deliverables: [
      "Individual 1:1 coaching focuses on a task you bring, with time to practice and ask questions.",
      "Group classes give participants guided practice with tasks such as drafting a follow-up and checking it against the source.",
      "Private company workshops use examples from your teamΓÇÖs work and the AI tools your staff use.",
    ],
  },
] as const;
