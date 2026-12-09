// Sample analysis results (demo data). Keyed by analysisType; document-aware
// variations are derived from the excerpt store where possible.

export const analysisTypes = [
  { id: 'executive_summary', label: 'Executive Summary', icon: 'FileText', description: 'A concise leadership-level summary of the document.' },
  { id: 'key_findings', label: 'Key Findings', icon: 'Lightbulb', description: 'The most important findings and takeaways.' },
  { id: 'risk_analysis', label: 'Risk Analysis', icon: 'ShieldAlert', description: 'Risks, concerns and mitigations.' },
  { id: 'action_items', label: 'Extract Action Items', icon: 'CheckSquare', description: 'Tasks, owners and deadlines mentioned in the document.' },
  { id: 'important_dates', label: 'Extract Important Dates', icon: 'CalendarClock', description: 'Dates, deadlines and commitments.' },
  { id: 'entities', label: 'Extract Entities', icon: 'Tags', description: 'People, organisations, systems and locations.' },
  { id: 'questions', label: 'Generate Questions', icon: 'HelpCircle', description: 'Questions worth asking based on this document.' },
  { id: 'comparison', label: 'Document Comparison', icon: 'GitCompareArrows', description: 'Compare two documents side by side.' },
];

export const mockAnalysisResults = {
  executive_summary: {
    title: 'Executive Summary',
    summary:
      'The document outlines the organisation-wide security, operational and compliance posture. Overall, controls are strong, with a small number of medium-severity findings requiring remediation. The recommendations emphasise faster incident response, stricter access governance and improved logging retention.',
    keyFindings: [
      'Multi-factor authentication is enforced for all administrative access.',
      'Encryption standards meet policy (TLS 1.2+, AES-256 at rest).',
      'Three medium-severity audit findings remain open, relating to logging retention and key rotation.',
      'Incident response targets: 30 minutes to initiate, 5 working days for the post-incident review.',
    ],
    risks: [
      'Open audit findings could affect the next compliance cycle if not remediated in time.',
      'Access key rotation gaps increase exposure in the event of credential leakage.',
    ],
    recommendations: [
      'Close the three open audit findings before the next quarterly review.',
      'Automate key rotation and add alerting on rotation policy violations.',
      'Run a tabletop incident-response exercise with the on-call rota.',
    ],
  },
  key_findings: {
    title: 'Key Findings',
    summary:
      'Analysis surfaced the most material findings across the document, ordered by business impact.',
    keyFindings: [
      'Enterprise onboarding time is targeted to fall from 21 to 14 days.',
      'Recurring revenue represents 82% of total income, up year-over-year.',
      'Churn risk is concentrated in the mid-market tier.',
      'Two of four assessed vendors lack ISO 27001 certification.',
      'Refunds must be processed within 5 business days of approval.',
    ],
    risks: [
      'Mid-market churn could erode the recurring revenue base if the renewal pilot fails.',
      'Vendor certification gaps create contractual and audit exposure.',
    ],
    recommendations: [
      'Prioritise the renewal programme for the 40 pilot accounts.',
      'Require certification remediation timelines from the two non-compliant vendors.',
    ],
  },
  risk_analysis: {
    title: 'Risk Analysis',
    summary:
      'The document contains a moderate risk profile. Most risks are operational and can be mitigated with existing controls, provided the recommended actions are carried out this quarter.',
    keyFindings: [
      'Medium-severity audit findings on logging retention and key rotation remain open.',
      'Vendor delivery reliability at 92% SLA attainment sits below the 95% target.',
      'Chargeback handling is only partially automated.',
    ],
    risks: [
      { level: 'High', text: 'Credential leakage risk due to incomplete key rotation.' },
      { level: 'Medium', text: 'Logging retention below policy window weakens incident forensics.' },
      { level: 'Medium', text: 'Vendor SLA misses may cascade into customer-facing delays.' },
      { level: 'Low', text: 'Manual refund approval above 500 EUR slows resolution.' },
    ],
    recommendations: [
      'Complete remediation of open audit findings within 30 days.',
      'Introduce automated alerts for SLA breaches on critical vendor services.',
      'Automate chargeback dispute assembly using existing usage logs.',
    ],
  },
  action_items: {
    title: 'Extract Action Items',
    summary: 'The following action items were identified in the document, with owners and deadlines where stated.',
    actionItems: [
      { text: 'Review all administrative access quarterly.', owner: 'Security Team', due: 'Quarterly' },
      { text: 'Initiate incident response within 30 minutes of detection.', owner: 'On-call Rota', due: 'Continuous' },
      { text: 'Complete post-incident reviews within five working days.', owner: 'Incident Lead', due: 'Per incident' },
      { text: 'Pilot proactive renewal programme with 40 mid-market accounts.', owner: 'Customer Success', due: 'End of Q3' },
      { text: 'Obtain ISO 27001 remediation timelines from two vendors.', owner: 'Procurement', due: 'Not stated' },
    ],
    recommendations: [
      'Assign explicit due dates to items currently marked "not stated".',
      'Track the renewal pilot with weekly reporting.',
    ],
  },
  important_dates: {
    title: 'Extract Important Dates',
    summary: 'Dates, deadlines and time-bound commitments found in the document.',
    dates: [
      { date: 'Quarterly', description: 'Administrative access review cycle.', source: 'Security policy, p.12' },
      { date: '30 minutes', description: 'Maximum time to initiate incident response after detection.', source: 'Security policy, p.34' },
      { date: '5 working days', description: 'Post-incident review completion window.', source: 'Security policy, p.34' },
      { date: '14 days', description: 'Target onboarding time-to-value for enterprise customers.', source: 'Q3 strategy, p.3' },
      { date: 'End of Q3', description: 'GA release of SSO and audit export integrations.', source: 'Q3 strategy, p.9' },
      { date: '5 business days', description: 'Refund processing window after approval.', source: 'Refund policy, p.4' },
    ],
    recommendations: [
      'Add these deadlines to the shared compliance calendar.',
    ],
  },
  entities: {
    title: 'Extract Entities',
    summary: 'Entities recognised across the document, grouped by type.',
    entities: [
      { type: 'Organisation', values: ['Security Team', 'Procurement', 'Customer Success', 'Vendor A', 'Vendor B'] },
      { type: 'System', values: ['KMS', 'SSO Integration', 'Audit Export', 'Production Systems'] },
      { type: 'Standard', values: ['ISO 27001', 'TLS 1.2', 'AES-256', 'SOC 2'] },
      { type: 'Metric', values: ['NPS 57', '82% recurring revenue', '18% YoY growth', '92% SLA attainment'] },
    ],
    recommendations: [
      'Cross-check vendor entities against the approved vendor register.',
    ],
  },
  questions: {
    title: 'Generate Questions',
    summary: 'Questions worth asking when reviewing this document.',
    questions: [
      'Are the three open audit findings on track for remediation before the next compliance cycle?',
      'What evidence exists that incident response meets the 30-minute initiation target in practice?',
      'Which mid-market accounts are included in the renewal pilot, and what is the success criterion?',
      'Have the two non-certified vendors committed to remediation timelines?',
      'Is the 14-day onboarding target measured end-to-end, including procurement steps?',
      'What triggered the decision to defer mobile offline mode, and what is the cost of the delay?',
    ],
    recommendations: [
      'Bring these questions to the next quarterly business review.',
    ],
  },
};

export const mockComparisonResult = {
  comparison:
    'The two documents overlap on security and compliance obligations but differ in scope: the Security Report is control-focused (technical measures, audit findings), while the Employee Handbook is policy-focused (entitlements, conduct and procedures). Where both address data protection, the Handbook defers to the technical standards defined in the Report.',
  similarities: [
    'Both mandate multi-factor authentication for privileged or administrative access.',
    'Both require security induction for new staff or system owners.',
    'Both reference the 5-working-day window for formal follow-up actions.',
  ],
  differences: [
    { topic: 'Scope', a: 'Technical controls and audit posture.', b: 'Employment policy and workplace conduct.' },
    { topic: 'Audience', a: 'Security, engineering and compliance teams.', b: 'All employees and line managers.' },
    { topic: 'Data handling', a: 'Defines encryption standards (TLS 1.2+, AES-256).', b: 'Defers to the security report for technical standards.' },
    { topic: 'Review cycle', a: 'Quarterly access and control reviews.', b: 'Annual policy review with HR sign-off.' },
  ],
  recommendations: [
    'Align the annual Handbook review with the quarterly security control cycle.',
    'Add a cross-reference from the Handbook to the encryption standards in the Report.',
    'Track the open audit findings as shared actions across both owners.',
  ],
};
