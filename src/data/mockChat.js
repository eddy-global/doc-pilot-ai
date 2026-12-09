// Mock assistant response library. Intent matching is keyword-based; each
// response carries sample citations drawn from the mock excerpt store.

export const mockChatResponses = [
  {
    match: /(summar|summary)/i,
    respond: (docs) => ({
      answer:
        `Here is a concise summary of **${docs?.name || 'the requested documents'}**:\n\n` +
        '- The document defines the organisation-wide posture: controls, obligations and measurable targets.\n' +
        '- Overall, the position is strong, with a small number of open findings requiring remediation this quarter.\n' +
        '- The most material commitments are a 30-minute incident response initiation window and quarterly access reviews.\n\nWould you like me to expand any of these points, or extract the action items?',
      sources: pickSources(docs, 2),
      followUps: ['What are the key findings?', 'Extract the action items', 'Identify risks and concerns'],
    }),
  },
  {
    match: /(risk|concern|threat|issue)/i,
    respond: (docs) => ({
      answer:
        'I identified the following risks and concerns in your documents:\n\n' +
        '- **Medium:** logging retention is below the policy window, weakening incident forensics.\n' +
        '- **Medium:** two of four assessed vendors lack ISO 27001 certification.\n' +
        '- **Low:** refund approvals above 500 EUR are manual and slow resolution.\n\n' +
        'Recommended next step: close the open audit findings within 30 days and require remediation timelines from the non-compliant vendors.',
      sources: pickSources(docs, 2),
      followUps: ['Extract the action items', 'What are the key findings?', 'Extract important dates'],
    }),
  },
  {
    match: /(date|deadline|commitment|timeline|schedule)/i,
    respond: (docs) => ({
      answer:
        'Important dates and commitments found in your documents:\n\n' +
        '- **Quarterly** — administrative access review (Security Report, p.12)\n' +
        '- **30 minutes** — incident response initiation after detection (p.34)\n' +
        '- **5 working days** — post-incident review window (p.34)\n' +
        '- **End of Q3** — GA release of SSO and audit export (Q3 Strategy, p.9)\n' +
        '- **5 business days** — refund processing window (Refund Policy, p.4)',
      sources: pickSources(docs, 3),
      followUps: ['Extract the action items', 'Summarise this document'],
    }),
  },
  {
    match: /(secur|mfa|multi-factor|auth)/i,
    respond: (docs) => ({
      answer:
        "According to the company's security policy, all administrative access must use **multi-factor authentication** and be reviewed **quarterly** by the security team. Additional requirements:\n\n" +
        '- Data in transit encrypted with TLS 1.2 or higher\n' +
        '- Data at rest encrypted with AES-256 via KMS\n' +
        '- Incident response initiated within 30 minutes of detection',
      sources: [
        { documentId: 'doc_001', documentName: 'Cloud Security and Compliance Report.pdf', page: 12, excerpt: 'All administrative access to production systems must use multi-factor authentication and be reviewed quarterly by the security team.' },
        { documentId: 'doc_001', documentName: 'Cloud Security and Compliance Report.pdf', page: 18, excerpt: 'Data in transit must be encrypted using TLS 1.2 or higher; data at rest must use AES-256 encryption managed via KMS.' },
      ],
      followUps: ['What are the compliance audit findings?', 'Identify risks and concerns'],
    }),
  },
  {
    match: /(policy|policies|handbook)/i,
    respond: (docs) => ({
      answer:
        'Your main company policies in the library:\n\n' +
        '- **Employee Handbook** — leave (25 days), hybrid working (up to 3 days/week), grievance procedure (20 working days)\n' +
        '- **Customer Refund Policy** — 14-day full refund window for unused licences, processed within 5 business days\n' +
        '- **Cloud Security Policy** — MFA, encryption standards, incident response timings\n\n' +
        'Would you like details of any specific policy?',
      sources: pickSources(docs, 2),
      followUps: ['Summarise the Employee Handbook', 'What are our security requirements?'],
    }),
  },
  {
    match: /(compare|differ|versus|vs\.?)/i,
    respond: (docs) => ({
      answer:
        'I can compare documents for you. In summary, a comparison typically covers:\n\n' +
        '- Overlapping obligations and shared definitions\n' +
        '- Differences in scope, audience and review cycles\n' +
        '- Contradictions that need reconciliation\n\n' +
        'Open **Document Analysis → Document Comparison** to select two documents and I will produce a structured comparison.',
      sources: [],
      followUps: ['Open the Document Analysis page', 'What are the key findings?'],
    }),
  },
  {
    match: /(finding|insight|important)/i,
    respond: (docs) => ({
      answer:
        'The most important findings across your knowledge library:\n\n' +
        '- Recurring revenue now represents **82%** of total income, up year-over-year.\n' +
        '- Enterprise onboarding time is targeted to fall from 21 to **14 days**.\n' +
        '- Customer satisfaction (NPS) reached **57**, up from 48.\n' +
        '- Three medium-severity audit findings remain open.\n' +
        '- Churn risk is concentrated in the mid-market tier.',
      sources: pickSources(docs, 3),
      followUps: ['Identify risks and concerns', 'Extract important dates'],
    }),
  },
  {
    match: /(recommend|suggestion|next step)/i,
    respond: (docs) => ({
      answer:
        'Main recommendations drawn from your documents:\n\n' +
        '1. Close the open audit findings before the next quarterly review.\n' +
        '2. Automate key rotation with alerting on policy violations.\n' +
        '3. Prioritise the renewal pilot for the 40 mid-market accounts.\n' +
        '4. Require ISO 27001 remediation timelines from the two non-compliant vendors.\n' +
        '5. Align the annual Handbook review with the quarterly security control cycle.',
      sources: pickSources(docs, 2),
      followUps: ['Extract the action items', 'What are the key findings?'],
    }),
  },
  {
    match: /(question|ask)/i,
    respond: (docs) => ({
      answer:
        'Questions worth asking based on your documents:\n\n' +
        '- Are the open audit findings on track for remediation before the next compliance cycle?\n' +
        '- What evidence exists that incident response meets the 30-minute target in practice?\n' +
        '- Which accounts are in the renewal pilot, and what is the success criterion?\n' +
        '- Have the non-certified vendors committed to remediation timelines?\n' +
        '- Is the 14-day onboarding target measured end-to-end?',
      sources: pickSources(docs, 2),
      followUps: ['Summarise this document', 'Identify risks and concerns'],
    }),
  },
  {
    match: /(who are you|what can you do|help|hello|hi\b)/i,
    respond: () => ({
      answer:
        "I'm **DocPilot Assistant**, your document intelligence assistant. I can:\n\n" +
        '- Summarise documents and extract key findings\n' +
        '- Identify risks, action items, dates and entities\n' +
        '- Compare two documents\n' +
        '- Search across your knowledge library\n\n' +
        'Try asking me to *summarise your latest report* or *identify risks in a proposal*.',
      sources: [],
      followUps: ['Summarise my latest documents', 'Find documents relating to company policies'],
    }),
  },
];

function pickSources(docs, n) {
  // Generic fallback citations drawn from the excerpt store.
  const all = [
    { documentId: 'doc_001', documentName: 'Cloud Security and Compliance Report.pdf', page: 12, excerpt: 'All administrative access to production systems must use multi-factor authentication and be reviewed quarterly by the security team.' },
    { documentId: 'doc_006', documentName: 'Annual Business Performance.pdf', page: 5, excerpt: 'Revenue grew 18% year-over-year, with recurring revenue now representing 82% of total income.' },
    { documentId: 'doc_003', documentName: 'Product Strategy Q3.pdf', page: 3, excerpt: 'Our strategic focus for Q3 is enterprise onboarding acceleration, reducing time-to-value from 21 to 14 days.' },
    { documentId: 'doc_004', documentName: 'Customer Refund Policy.pdf', page: 4, excerpt: 'Customers may request a full refund within 14 days of purchase for unused licences; refunds are processed within 5 business days.' },
    { documentId: 'doc_002', documentName: 'Company Employee Handbook.pdf', page: 21, excerpt: 'Hybrid working is permitted up to three days per week, subject to team-level agreements and role requirements.' },
  ];
  return all.slice(0, n || 2);
}

export function findMockResponse(userMessage, documents = []) {
  const docs = documents[0] || null;
  for (const entry of mockChatResponses) {
    if (entry.match.test(userMessage)) return entry.respond(docs);
  }
  return {
    answer:
      "I've looked through your knowledge library. I don't have a direct match for that question in the processed documents yet.\n\n" +
      'Try one of these:\n\n' +
      '- *Summarise the latest uploaded report*\n' +
      '- *What are our company policies?*\n' +
      '- *Identify potential risks in a proposal*\n' +
      '- *Find all references to a particular topic*',
    sources: [],
    followUps: ['Summarise my latest documents', 'What are the key findings?'],
  };
}
