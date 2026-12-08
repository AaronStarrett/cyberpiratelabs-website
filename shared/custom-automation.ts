/** Keep previously published demo links working with the existing inquiry fields. */
export const customConsultation = {
  name: "Workflow consultation",
  requestKind: "custom" as const,
  interest: "not-sure" as const,
  context: "I'd like a custom automation consultation.\n\nThe workflow I'd like to discuss: ",
};
export const customConsultationHref = "/demo/?consultation=custom-automation&interest=not-sure";

export const customAutomationSteps = [
  { title: "Map the work", text: "In the paid assessment, we follow one task from the person who starts it to the person who uses the result. We look for rework, waiting and exceptions." },
  { title: "Choose what to try", text: "You get ranked opportunities, cost and savings assumptions, and a practical roadmap. We flag gaps in data, access or tool support before proposing a pilot." },
  { title: "Agree on the pilot", text: "We set the deliverable, price, boundaries and success measure together. For a report workflow, the measure might be time from field update to approved report." },
  { title: "Build and test", text: "We connect the agreed tools, test typical and incomplete inputs, and check what happens when a connection fails or someone needs to step in." },
  { title: "Hand it over", text: "Your team tries the workflow with CPL, practices the approval and recovery steps, and gets written instructions. We review the pilot against the agreed measure." },
  { title: "Decide what follows", text: "Run the workflow yourselves or agree on monthly support for monitoring, fixes and improvements. A wider rollout needs its own business case and scope." },
];

export const customAutomationFaqs = [
  { q: "Does the workflow need AI?", a: "Many handoffs only need a form, a rule or a connection between tools. AI can help where the input varies, such as turning a technician’s notes into a draft for a supervisor to check." },
  { q: "Can you work with our existing software?", a: "We check your tools, permissions and available integrations in the assessment. If a system limits what can be connected, we explain what can be done reliably and where a person still needs to act." },
  { q: "Who looks after the workflow after launch?", a: "Your team gets role-based training and a handoff guide. If you want CPL to help after launch, we can agree on monthly monitoring, maintenance and improvements, including which systems and changes are covered." },
  { q: "What should we bring to the first conversation?", a: "Describe one task, how often it happens, the tools involved and what a good result looks like. Keep customer records, payment details and passwords out of the inquiry." },
];
