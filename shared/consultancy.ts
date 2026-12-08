export const consultancyServices = [
  {
    id: "strategy",
    name: "AI strategy and advisory",
    summary: "Decide which workflow is worth fixing first.",
    situation: "Your team has a list of AI ideas but little evidence about which would help. We follow a real piece of work, from the person who starts it to the person who needs the result.",
    deliverables: [
      "A paid workflow assessment that maps the handoffs, repeated work and delays.",
      "Ranked opportunities with the assumptions behind the estimated costs and savings.",
      "A practical roadmap and a recommended pilot with a measure your team can check.",
    ],
  },
  {
    id: "implementation",
    name: "Implementation and automation",
    summary: "Get a tested workflow that fits the tools your team uses.",
    situation: "Someone is retyping job details, chasing missing fields or copying updates between systems. We build and test the fix with the people who do that work.",
    deliverables: [
      "A working workflow, integration, internal AI assistant or custom tool, depending on the job.",
      "Tests against agreed examples, including incomplete inputs and exceptions that need a person.",
      "Documentation and a handoff covering how to run the workflow and recover when a step fails.",
    ],
  },
  {
    id: "training",
    name: "Team training and rollout",
    summary: "Give each person the practice and instructions to run the new process.",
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
    situation: "A local fix may leave a larger handoff unresolved between the field, dispatch and the office. When a wider change is justified, we plan it with the people responsible for each part.",
    deliverables: [
      "A multi-team process design with clear responsibilities across handoffs.",
      "A phased plan to keep, integrate or replace systems where the evidence supports it.",
      "Training, adoption checks and measured results for each phase before deciding whether to expand.",
    ],
  },
] as const;
