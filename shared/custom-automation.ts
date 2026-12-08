/** Keep previously published demo links working with the existing inquiry fields. */
export const customConsultation = {
  name: "Workflow consultation",
  requestKind: "custom" as const,
  interest: "not-sure" as const,
  context: "I'd like a custom automation consultation.\n\nThe workflow I'd like to discuss: ",
};
export const customConsultationHref = "/demo/?consultation=custom-automation&interest=not-sure";

export const customAutomationSteps = [
  { title: "Define the scope", text: "Choose the workflow, who will use it and the outcome it needs to deliver. We agree on the price, boundaries and success measure before a build begins." },
  { title: "Confirm the connections", text: "Check the systems, data, authorized access and permissions the workflow needs. Identify where a person must review or approve a change." },
  { title: "Build the workflow", text: "Connect the agreed tools and set up the handoffs. Use a rule or form where it does the job, and AI where it helps with a task such as drafting a summary." },
  { title: "Test with your team", text: "Try routine cases, incomplete inputs and failed connections. Check that the right person sees each exception and can take over." },
  { title: "Hand it over", text: "Your team tries the workflow with CPL, practices the approval and recovery steps, and gets written instructions. We review results against the success measure." },
  { title: "Decide what follows", text: "Run the workflow yourselves or agree on monthly support for monitoring, fixes and improvements. A wider rollout needs its own business case and scope." },
];

export const customAutomationFaqs = [
  { q: "Can we buy just the assessment?", a: "Yes. The AI & Workflow Assessment is a paid advisory engagement. You receive a roadmap you can act on internally or share with another provider. Implementation, integrations and automation are optional and have their own scope and fee." },
  { q: "Does the workflow need AI?", a: "Many handoffs only need a form, a rule or a connection between tools. AI can help where the input varies, such as drafting a summary of a customer’s request for the account lead to review." },
  { q: "Can you work with our existing software?", a: "We check your tools, permissions and available integrations in the assessment. If a system limits what can be connected, we explain what can be done reliably and where a person still needs to act." },
  { q: "Who looks after the workflow after launch?", a: "Your team gets role-based training and a handoff guide. If you want CPL to help after launch, we can agree on monthly monitoring, maintenance and improvements, including which systems and changes are covered." },
  { q: "What should we bring to the first conversation?", a: "Describe one task, how often it happens, the tools involved and what a good result looks like. Keep customer records, payment details and passwords out of the inquiry." },
];
