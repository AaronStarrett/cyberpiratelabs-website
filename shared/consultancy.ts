export const assessmentName = "AI & Workflow Assessment";

export const consultancyServices = [
  {
    id: "strategy",
    name: "AI strategy and advisory",
    summary: "Get a paid AI & Workflow Assessment and a prioritized roadmap your team can act on.",
    situation: "We review the agreed workflows with the people who run them, from the first request through the final handoff. The assessment ends with a written roadmap you can use internally, share with another provider or bring back to CPL.",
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
    summary: "Get a tested workflow that fits the tools your team uses.",
    situation: "If you want us to build a recommended fix, implementation is a separately scoped and paid engagement. For a pilot, we agree the workflow, boundaries and success measure, then test it with the people who do the work.",
    deliverables: [
      "A working workflow, integration, internal AI assistant or custom tool, depending on the job.",
      "Tests against agreed examples, including incomplete inputs and exceptions that need a person.",
      "Documentation and a handoff covering how to run the workflow and recover when a step fails.",
    ],
  },
  {
    id: "training",
    name: "Team training and rollout",
    summary: "Train each role to run a newly implemented workflow and handle exceptions.",
    situation: "A change that looks clear in a demo can be harder to use on a busy shift. We train each role on its own tasks, including when to review an output or ask for help.",
    deliverables: [
      "Role-based training using examples from the work your team does.",
      "A handoff guide with review points, approval responsibilities and a path for exceptions.",
      "An adoption plan that names owners and sets check-ins to see where people still need help.",
    ],
  },
  {
    id: "support",
    name: "Ongoing support and improvement",
    summary: "Arrange monthly help for a workflow once it is in use.",
    situation: "Forms change, connections fail and new exceptions turn up. If you want ongoing help, we agree which workflows to cover and who handles each kind of issue.",
    deliverables: [
      "An optional monthly scope listing covered workflows, maintenance and monitoring.",
      "Agreed limits for fixes, improvements and support requests.",
      "A record of changes and a review of which improvement to tackle next.",
    ],
  },
  {
    id: "transformation",
    name: "Phased digital transformation",
    summary: "Redesign work that crosses teams, one measurable phase at a time.",
    situation: "An improvement in one department can leave the next team with the same backlog. When a wider change is justified, we work across teams to redesign the handoffs and check the outcome of each phase.",
    deliverables: [
      "A multi-team process design with clear responsibilities across handoffs.",
      "A phased plan to keep, integrate or replace systems where the evidence supports it.",
      "Training, adoption checks and measured results for each phase before deciding whether to expand.",
    ],
  },
  {
    id: "education",
    name: "AI Education",
    summary: "Learn to use existing AI tools through 1:1 coaching, group classes or private company workshops.",
    situation: "Choose AI Education on its own. Sessions are available virtually or in person in Indiana by arrangement.",
    deliverables: [
      "Individual 1:1 coaching focuses on a task you bring, with time to practice and ask questions.",
      "Group classes give participants guided practice with tasks such as drafting a follow-up and checking it against the source.",
      "Private company workshops use examples from your team’s work and the AI tools your staff use.",
    ],
  },
] as const;
