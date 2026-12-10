export const site = {
  name: 'Madhav Labs',
  url: new URL(process.env.SITE_URL || `http://localhost:${process.env.PORT || 5173}`).origin,
  email: process.env.CONTACT_EMAIL || '',
  login: process.env.WORKSPACE_URL || '/demo/',
  linkedin: process.env.LINKEDIN_URL || '',
  booking: process.env.DEMO_BOOKING_URL || '',
  logo: '/assets/brand/madhav-labs-logo.webp',
  logoDark: '/assets/brand/madhav-labs-logo-dark.webp',
  mark: '/assets/brand/madhav-labs-mark.png',
  markDark: '/assets/brand/madhav-labs-mark-dark.png',
  demoEndpoint: '/api/website/requestDemo',
  betaEndpoint: '/api/website/elite-beta',
  date: '2026-12-08',
};

export const modules = [
  { id: 'infrastructure', name: 'Infrastructure monitoring', original: 'Infra Monitoring (Enterprise)', rate: 10, basis: 'hosts', unit: 'host', description: 'Host metrics, resource utilization, and infrastructure health.' },
  { id: 'logs', name: 'Log monitoring', original: 'Log Monitoring', rate: 100, basis: 'hosts', unit: 'host', description: 'Bring log analysis and monitoring into your incident workflow.' },
  { id: 'data', name: 'Log data', original: 'Data Log (GiB)', rate: 2, basis: 'gib', unit: 'GiB', description: 'Scale your data volume independently of your host count.' },
  { id: 'anomaly', name: 'Anomaly detection', original: 'Anomaly Detection / Incident Prediction', rate: 150, basis: 'hosts', unit: 'host', description: 'Add anomaly detection and incident prediction to your stack.' },
  { id: 'correlation', name: 'Event correlation', original: 'Correlation (Events / GiB)', rate: 125, basis: 'hosts', unit: 'host', description: 'Connect events, dependencies, and root-cause analysis.' },
  { id: 'apm', name: 'Application monitoring', original: 'APM', rate: 25, basis: 'hosts', unit: 'host', description: 'Understand application performance and transaction behavior.' },
  { id: 'automation', name: 'Automation', original: 'Automation', rate: 15, basis: 'workflows', unit: 'workflow', description: 'Build incident-response and operational workflows.' },
];

export const billing = [
  { id: 'monthly', name: 'Monthly', discount: 0, commitment: 'No long-term commitment' },
  { id: 'annual', name: 'Annual', discount: 0.1, commitment: '1-year commitment' },
  { id: 'enterprise', name: 'Enterprise', discount: 0.2, commitment: '3-year commitment' },
];

export const products = [
  { slug: 'infrastructure', name: 'Infrastructure monitoring', category: 'Observe', icon: 'server', headline: 'Every layer. In focus.', description: 'Bring host, cloud, and container signals into one view of your infrastructure.', points: ['Track CPU, memory, storage, and resource utilization.', 'Understand hosts and services in the context of their dependencies.', 'Investigate changes alongside application and incident signals.'], workflow: ['Choose the hosts and workloads that matter to your service.', 'Establish a baseline for resource use and performance.', 'Use changes in those signals to guide an investigation.'] },
  { slug: 'applications', name: 'Application performance', category: 'Observe', icon: 'layers', headline: 'Follow the request. Find the friction.', description: 'Understand the application behavior behind a slow response or failed transaction.', points: ['Inspect application latency and errors.', 'Connect transaction behavior with infrastructure context.', 'Use traces and database activity to narrow an investigation.'], workflow: ['Start with an affected service or transaction.', 'Compare latency, errors, and recent behavior.', 'Follow dependencies to the part of the request that needs attention.'] },
  { slug: 'logs', name: 'Log management', category: 'Observe', icon: 'terminal', headline: 'Find meaning in the details.', description: 'Put log events in the same conversation as the services and incidents they describe.', points: ['Bring logs together for investigation.', 'Search and filter events around a relevant time window.', 'Use log context alongside metrics and application signals.'], workflow: ['Identify the service and time window.', 'Filter logs for changes, failures, and repeated patterns.', 'Compare those events with the incident timeline.'] },
  { slug: 'digital-experience', name: 'Digital experience', category: 'Observe', icon: 'globe', headline: 'See the experience beyond your servers.', description: 'Understand web performance in the context of the systems that deliver it.', points: ['Investigate slow journeys and application response.', 'Connect user-facing performance with backend signals.', 'Prioritize issues using the experience they affect.'], workflow: ['Choose a critical user journey.', 'Look for changes in response and availability.', 'Connect the affected journey with its application dependencies.'] },
  { slug: 'processes', name: 'Process monitoring', category: 'Observe', icon: 'activity', headline: 'Understand the work behind the workload.', description: 'Explore the processes consuming resources and supporting your services.', points: ['Inspect process-level resource behavior.', 'Compare process changes with host performance.', 'Use workload context to support troubleshooting.'], workflow: ['Start with the affected host.', 'Inspect resource-heavy or changed processes.', 'Correlate process behavior with application symptoms.'] },
  { slug: 'correlation', name: 'Correlation & root cause', category: 'Understand', icon: 'network', headline: 'Connect the dots. Keep the context.', description: 'Bring events, dependencies, and symptoms together to understand where to investigate.', points: ['Explore relationships between services and dependencies.', 'Compare related events in one incident timeline.', 'Use root-cause context to prioritize the next action.'], workflow: ['Select the incident that needs investigation.', 'Follow its service and dependency relationships.', 'Compare related signals before deciding on an action.'] },
  { slug: 'ai-insights', name: 'AI observability', category: 'Understand', icon: 'spark', headline: 'A clearer view of what matters.', description: 'Explore predictive insights, anomaly detection, and an AI assistant for monitoring and investigation.', points: ['Surface unusual patterns in operational signals.', 'Bring predictive context to an investigation.', 'Explore AI-assisted workflows with your team.'], workflow: ['Define the service behavior that matters.', 'Review unusual patterns against the surrounding context.', 'Validate insights before using them to guide a response.'] },
  { slug: 'automation', name: 'Automation & remediation', category: 'Act', icon: 'workflow', headline: 'Give every insight a next step.', description: 'Connect incident-response workflows with the actions your team already understands.', points: ['Explore ITPA, RPA, and recovery workflows.', 'Connect operational steps across your tools.', 'Design response workflows around permissions and approvals.'], workflow: ['Choose a repeatable operational task.', 'Define its trigger, permissions, and approval path.', 'Validate the workflow and its recovery conditions.'] },
  { slug: 'dashboards', name: 'Dashboards & analytics', category: 'Understand', icon: 'chart', headline: 'The right signals. Your view.', description: 'Build an operational view around the services, signals, and questions your team works with.', points: ['Bring relevant signals into a shared view.', 'Explore AI Dashboard and Metric Flex.', 'Keep monitoring and investigation connected.'], workflow: ['Choose the question your dashboard should answer.', 'Select the signals and context that support it.', 'Review the dashboard during real operational decisions.'] },
];

export const solutions = [
  { slug: 'sre', name: 'SRE teams', icon: 'activity', headline: 'More understanding. Less firefighting.', description: 'Keep the investigation focused when every signal seems urgent.', intro: 'Site reliability teams need a clear path from an alert to an informed response. Bring service behavior, dependencies, and operational context into the same workflow.', points: ['Start with the service impact, then follow the signals.', 'Keep related events and dependencies in the same investigation.', 'Turn repeatable response steps into considered workflows.'], product: 'correlation' },
  { slug: 'devops', name: 'DevOps teams', icon: 'code', headline: 'Keep delivery and reliability connected.', description: 'Understand what changed, what it affected, and where to look next.', intro: 'A release is only part of the story. Connect application behavior with the infrastructure and operational signals that surround it.', points: ['Investigate application behavior alongside infrastructure.', 'Use logs and traces to understand a changed service.', 'Share context between the people delivering and running software.'], product: 'applications' },
  { slug: 'platform-teams', name: 'Platform teams', icon: 'layers', headline: 'A shared view of a complex estate.', description: 'Make infrastructure context easier for every team to use.', intro: 'Platform teams support many services, workloads, and stakeholders. Create a common view of the environment while keeping the details available for investigation.', points: ['Explore host, cloud, and container signals together.', 'Understand dependencies across the platform.', 'Make operational views useful to the teams relying on them.'], product: 'infrastructure' },
];

export const principles = [
  { icon: 'layers', title: 'Clarity, by design.', description: 'Give every signal a purpose. Keep the experience focused on the information that helps a team understand its systems.' },
  { icon: 'network', title: 'Context, kept close.', description: 'Bring services, dependencies, and operational decisions together. Make the next step easier to understand and discuss.' },
];

export const disciplines = [
  { icon: 'server', name: 'Platform engineering.', description: 'Connect infrastructure, application behavior, and service dependencies in one operational view.' },
  { icon: 'spark', name: 'Applied intelligence.', description: 'Explore patterns and anomalies with the evidence and context needed to evaluate an insight.' },
  { icon: 'layers', name: 'Product craft.', description: 'Keep complex workflows understandable through thoughtful interaction, clear language, and purposeful design.' },
];

const technologyGroups = {
  'Cloud & infrastructure': ['Amazon Web Services', 'Amazon CloudWatch', 'Amazon CloudTrail', 'Microsoft Azure', 'Google Cloud', 'VMware vCenter', 'AWS Lambda'],
  'Containers & delivery': ['Kubernetes', 'Docker', 'GitHub', 'Jenkins', 'Kafka', 'Confluent'],
  'Observability': ['OpenTelemetry', 'Prometheus', 'Grafana', 'Datadog', 'New Relic', 'AppDynamics', 'Dynatrace', 'ExtraHop', 'OpenTSDB', 'BigPanda', 'Nagios', 'Zabbix', 'Sysdig', 'StatsD', 'Sentry'],
  'Logs & data': ['Fluentd', 'Elasticsearch', 'Splunk', 'Sumo Logic', 'MySQL', 'Oracle Database', 'Microsoft SQL Server', 'Cassandra', 'Snowflake', 'Hive', 'Google BigQuery', 'JDBC'],
  'Collaboration & identity': ['Slack', 'Microsoft Teams', 'Jira', 'ServiceNow', 'Active Directory'],
  'Languages & SDKs': ['C++', '.NET', 'Erlang / Elixir', 'Go', 'Java', 'JavaScript', 'PHP', 'Python', 'Ruby', 'Rust', 'Swift'],
};

export const technologies = Object.entries(technologyGroups).flatMap(([category, names]) => names.map(name => ({
  name,
  category,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  icon: category.startsWith('Cloud') ? 'cloud' : category.startsWith('Containers') ? 'layers' : category === 'Observability' ? 'activity' : category.startsWith('Logs') ? 'database' : category.startsWith('Collaboration') ? 'message' : 'code',
})));

export const articles = [
  {
    slug: 'from-alert-to-answer', title: 'From alert to answer.', subtitle: 'A practical incident investigation workflow.', category: 'Incident response', visual: 'network',
    description: 'A practical workflow for investigating incidents using service impact, metrics, logs, traces, and dependency context.',
    body: `<p>An alert tells you that a condition changed. It rarely tells you the whole story. A useful investigation starts with the affected service, keeps the timeline visible, and tests explanations against more than one signal.</p>
      <h2>Start with impact</h2><p>Before collecting more graphs, establish what is affected. Is a critical request failing? Is the service slower than normal? Is the symptom limited to one region, tenant, or deployment? Write down the scope and the time it started. This gives every investigation a shared starting point.</p>
      <h2>Build a short timeline</h2><p>Place the first symptom alongside recent changes: a deployment, a configuration update, a traffic change, or a dependency failure. A nearby change is a useful lead, but timing alone does not prove causation. Keep alternatives open until the signals support an explanation.</p>
      <h2>Compare different signals</h2><p>Metrics help describe how behavior changed. Logs provide events and details around the change. Traces help locate where a request spent time or failed. Dependency context explains how a problem could travel between components. Use these signals together rather than treating each tool as a separate investigation.</p>
      <h2>Test the explanation</h2><p>A good explanation accounts for the scope, timing, and behavior of the incident. If you suspect a database connection limit, check whether connection use changed, whether affected traces wait on the database, and whether unrelated services behave normally. Look for evidence that could disprove the theory.</p>
      <h2>Choose a reversible response</h2><p>Evaluate the blast radius and permissions before changing production. Prefer an established runbook with an owner and a rollback condition. Record what you expect the action to change so that the team can verify the result rather than relying on a quieter alert feed.</p>
      <h2>Confirm recovery</h2><p>Check the original user-facing symptom and the underlying signals. An alert clearing is useful, but the important question is whether the service recovered. Leave a concise record of the evidence, the action, and the recovery checks for the next responder.</p>
      <aside class="article-callout"><strong>A useful incident note</strong><p>Impact · Start time · Recent changes · Supporting signals · Current explanation · Response owner · Recovery check.</p></aside>`,
  },
  {
    slug: 'kubernetes-signals-that-matter', title: 'The Kubernetes signals that matter.', subtitle: 'Start with services, then follow the workload.', category: 'Infrastructure', visual: 'layers',
    description: 'A focused checklist for Kubernetes monitoring, from service behavior to workloads, nodes, dependencies, and changes.',
    body: `<p>Kubernetes can produce a large amount of telemetry. The challenge is choosing signals that help a responder make a decision. Begin with the services your users depend on, then use workload and node context to explain their behavior.</p>
      <h2>Keep the service in view</h2><p>Track request rate, errors, and latency for important services. Where possible, define the boundary of a successful request clearly. These signals help distinguish a noisy component from a problem that affects a user journey.</p>
      <h2>Watch workload health</h2><p>Inspect restarts, pending pods, readiness, and resource use. A restart count needs context: one restart during a planned rollout is different from repeated crashes in a critical service. Keep the deployment version and event timeline available alongside the metric.</p>
      <h2>Understand resource pressure</h2><p>Compare CPU and memory use with requests, limits, and node capacity. Look for throttling, evictions, and scheduling constraints. Avoid reacting to an isolated utilization percentage without knowing whether the application is slowing or failing.</p>
      <h2>Follow dependencies</h2><p>A healthy pod can still deliver a poor experience when a database, queue, or external service is unavailable. Use dependency context and request traces to connect workload behavior with the systems it relies on.</p>
      <h2>Make changes visible</h2><p>Bring rollouts, configuration changes, and infrastructure events into the investigation timeline. Keep useful dimensions such as service, environment, namespace, workload, and version consistent across telemetry. Avoid putting secrets or unnecessary personal information in attributes.</p>
      <h2>Start small and review</h2><p>Choose a critical service, define its useful signals, and run through a realistic incident exercise. Keep the views that helped explain the problem. Refine the alerts and dashboards that added noise without changing the decision.</p>
      <aside class="article-callout"><strong>Your starting checklist</strong><p>Service health · Workload readiness · Restarts · Resource pressure · Dependencies · Recent changes · Ownership.</p></aside>`,
  },
  {
    slug: 'observability-without-the-noise', title: 'Observability without the noise.', subtitle: 'Design alerts around decisions.', category: 'SRE practice', visual: 'chart',
    description: 'How to make alerts more useful by defining impact, ownership, context, and an actionable response.',
    body: `<p>A useful alert creates a clear decision for a person who can act. More alerts do not automatically create more understanding. Start by asking what the alert means, who owns the response, and what evidence the responder needs.</p>
      <h2>Define the decision</h2><p>Describe the user or business impact that would justify an interruption. A resource threshold may be an important diagnostic signal, but it should not always page a person by itself. Connect the condition with service behavior and the response it requires.</p>
      <h2>Include enough context</h2><p>An alert should identify the affected service, environment, start time, owner, and relevant investigation links. Include a short explanation of what changed and where to begin. Avoid expecting a responder to reconstruct this context from several disconnected systems.</p>
      <h2>Group related symptoms</h2><p>A shared dependency can create failures in many services. Keep related events in a common incident view so the team can investigate the relationship instead of assigning every symptom a separate explanation. Grouping should remain explainable and preserve the original evidence.</p>
      <h2>Review the response</h2><p>After an incident, ask which alerts changed a decision and which only repeated information. Improve the trigger, routing, runbook, or context. Track whether the alert has an owner and whether the recovery condition actually represents a healthy service.</p>
      <h2>Keep automation deliberate</h2><p>Automate repeatable steps only after the team understands the trigger, permissions, failure modes, and rollback path. A workflow should make its action and result visible. Keep human approval where the impact or uncertainty warrants it.</p>
      <aside class="article-callout"><strong>Before you enable an alert</strong><p>What is affected? Who responds? What decision does it support? What evidence is linked? How will recovery be checked?</p></aside>`,
  },
];

export const guides = [
  {
    slug: 'getting-started', title: 'Explore Madhav Labs', description: 'A quick guide to the interactive product preview and your evaluation.', icon: 'play',
    body: `<p>Start with the interactive preview to see how service signals, incidents, and dependency context fit together. The preview uses illustrative sample data and does not connect to your production environment.</p>
      <h2>Open the product preview</h2><p>Visit the <a href="/demo/">interactive demo</a>. The overview brings service health, an activity chart, and open incidents into a compact workspace. Use the tabs to switch between the overview, incident list, and service map.</p>
      <h2>Investigate a sample incident</h2><p>Select an incident to see its affected service, observed symptoms, and a suggested investigation path. Follow the relationship between the service and its dependency. The preview is designed to illustrate a workflow, rather than represent live operational results.</p>
      <h2>Try a response simulation</h2><p>In the incident detail, choose the recovery preview to see the sample incident move through a response and a recovery check. This changes only the local demonstration. It does not run a workflow against an external system.</p>
      <h2>Prepare your evaluation</h2><p>Choose a service or workload you want to understand, list the technologies it uses, and identify the decisions your team needs to make. Review the integration catalog and pricing estimator, then request a guided demo using that context.</p>
      <h2>Before connecting production</h2><p>Confirm supported collection methods, credentials, deployment requirements, retention, and access controls with the Madhav Labs team. Define what data is needed and keep secrets out of telemetry.</p>`,
  },
  {
    slug: 'telemetry-basics', title: 'Metrics, logs, and traces', description: 'Understand the telemetry behind service behavior.', icon: 'chart',
    body: `<p>Metrics, logs, and traces answer different parts of an operational question. The useful starting point is a service and the behavior you want to understand.</p>
      <h2>Metrics describe behavior over time</h2><p>Use measurements such as request rate, error rate, latency, and resource utilization to find changes and establish a baseline. Choose units, aggregation windows, and labels deliberately so comparisons remain meaningful.</p>
      <h2>Logs describe events</h2><p>Use structured events to understand what happened around a relevant time window. Consistent service, environment, and severity fields make filtering easier. Avoid collecting credentials or unnecessary personal data.</p>
      <h2>Traces describe a request</h2><p>A trace follows a request through spans representing work and dependencies. It can help locate where time was spent or where a failure occurred. Consistent context propagation makes the relationship easier to follow.</p>
      <h2>Keep the context consistent</h2><p>Use shared service and environment names across your signals. For OpenTelemetry instrumentation, start with the standard resource and semantic conventions. Review sampling, cardinality, and retention as part of the collection plan.</p>
      <h2>Plan your Madhav Labs connection</h2><p>Discuss the supported collection path and authentication requirements for your deployment with the team. A technology appearing in the catalog is a starting point for evaluation; confirm the specific data types and features you need before rollout.</p>`,
  },
  {
    slug: 'incident-workflow', title: 'Investigate an incident', description: 'Keep impact, context, and recovery in the same workflow.', icon: 'network',
    body: `<p>A consistent incident workflow helps a team make decisions together. Keep a concise record of the impact, evidence, explanation, action, and recovery checks.</p>
      <h2>Establish the boundary</h2><p>Identify the affected service and environment. Record when the behavior changed and which requests or users are affected. Assign an investigation owner and make the current context easy to share.</p>
      <h2>Follow the signals</h2><p>Compare metrics, logs, and traces in the incident time window. Follow the service dependencies and recent changes. Use more than one signal to test a suspected cause.</p>
      <h2>Record the decision</h2><p>Before taking an action, describe its expected effect, approval requirements, and rollback condition. Keep the responder and action time in the incident record.</p>
      <h2>Verify recovery</h2><p>Check the original symptom and the relevant service signals. Record what recovered, what remains uncertain, and what the team should follow up on.</p>
      <h2>Make the next response easier</h2><p>Update the runbook, alert context, or dashboard using what the investigation taught you. Download the <a href="/downloads/incident-checklist.txt" download>incident checklist</a> for a concise starting template.</p>`,
  },
  {
    slug: 'integration-planning', title: 'Plan an integration', description: 'Prepare the scope, permissions, and collection requirements.', icon: 'plug',
    body: `<p>A connection is useful when it brings the right signals into a clear operational workflow. Start with the service you need to understand rather than a list of every available data source.</p>
      <h2>Choose the scope</h2><p>List the hosts, services, workloads, and dependencies involved in your evaluation. Identify which metrics, logs, events, or traces help answer the questions your team has.</p>
      <h2>Review the collection path</h2><p>Use the <a href="/integrations/">technology catalog</a> to identify relevant systems. Confirm the supported connection method, agent or collector requirements, network access, and deployment compatibility with the Madhav Labs team.</p>
      <h2>Define permissions</h2><p>Give integrations only the access they need. Establish who owns credentials, how they are rotated, and how the connection can be disabled. Keep monitoring credentials separate from permissions that can change production.</p>
      <h2>Keep data boundaries explicit</h2><p>Review data residency, retention, sampling, and attribute filtering before collection. Agree on the handling of personal or sensitive information and avoid sending secrets in telemetry.</p>
      <h2>Validate a representative service</h2><p>Begin with a bounded workload. Verify that the expected signals arrive with the correct service and environment context. Review coverage and cost before expanding collection.</p>`,
  },
];

export const incidents = [
  { id: 'INC-2048', title: 'Checkout latency', service: 'checkout-api', severity: 'Critical', detail: 'Requests are spending more time waiting for a database connection.', cause: 'Database connection saturation', signal: 'Database wait time and request latency changed in the same sample window.', action: 'Preview a connection-pool recovery', impact: 'Checkout requests', time: '4 min ago' },
  { id: 'INC-2047', title: 'Worker memory pressure', service: 'order-worker', severity: 'Warning', detail: 'The sample worker is using more memory than its recent baseline.', cause: 'Growing in-memory job queue', signal: 'Queue depth increased alongside worker memory in the sample data.', action: 'Preview a worker recovery', impact: 'Order processing', time: '12 min ago' },
  { id: 'INC-2046', title: 'Payment response time', service: 'payments-api', severity: 'Warning', detail: 'A payment dependency is responding more slowly in this sample scenario.', cause: 'Slow downstream payment dependency', signal: 'The downstream span accounts for most of the sample request time.', action: 'Preview a dependency recovery', impact: 'Payment requests', time: '18 min ago' },
];
