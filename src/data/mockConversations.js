// Sample conversation history (demo data).
export const mockConversations = [
  {
    id: 'conv_001',
    title: 'Security policy questions',
    createdAt: '2026-11-25T10:12:00Z',
    updatedAt: '2026-11-25T10:41:00Z',
    documentIds: ['doc_001'],
    messages: [
      {
        id: 'msg_001',
        role: 'assistant',
        content:
          "Hello! I'm DocPilot Assistant. I can help you explore your documents, find information, summarise reports, compare files and uncover important insights.",
        createdAt: '2026-11-25T10:12:00Z',
        sources: [],
      },
      {
        id: 'msg_002',
        role: 'user',
        content: 'What are the key security requirements for admin access?',
        createdAt: '2026-11-25T10:13:00Z',
      },
      {
        id: 'msg_003',
        role: 'assistant',
        content:
          'According to the security policy, all administrative access must use multi-factor authentication, and quarterly access reviews are mandatory. Key requirements:\n\n- Multi-factor authentication for all admin accounts\n- Quarterly access review by the security team\n- Encryption of data in transit (TLS 1.2+) and at rest (AES-256)\n- Incident response initiated within 30 minutes of detection',
        createdAt: '2026-11-25T10:13:20Z',
        sources: [
          { documentId: 'doc_001', documentName: 'Cloud Security and Compliance Report.pdf', page: 12, excerpt: 'All administrative access to production systems must use multi-factor authentication and be reviewed quarterly by the security team.' },
          { documentId: 'doc_001', documentName: 'Cloud Security and Compliance Report.pdf', page: 18, excerpt: 'Data in transit must be encrypted using TLS 1.2 or higher; data at rest must use AES-256 encryption managed via KMS.' },
        ],
      },
    ],
  },
  {
    id: 'conv_002',
    title: 'Q3 strategy summary',
    createdAt: '2026-11-27T15:02:00Z',
    updatedAt: '2026-11-27T15:19:00Z',
    documentIds: ['doc_003'],
    messages: [
      {
        id: 'msg_010',
        role: 'user',
        content: 'Give me a short summary of the Q3 product strategy.',
        createdAt: '2026-11-27T15:02:00Z',
      },
      {
        id: 'msg_011',
        role: 'assistant',
        content:
          'The Q3 product strategy focuses on accelerating enterprise onboarding, cutting time-to-value from 21 to 14 days, and shipping two major integrations (SSO and audit export) to general availability. The mobile offline feature is deferred to Q4.',
        createdAt: '2026-11-27T15:02:40Z',
        sources: [
          { documentId: 'doc_003', documentName: 'Product Strategy Q3.pdf', page: 3, excerpt: 'Our strategic focus for Q3 is enterprise onboarding acceleration, reducing time-to-value from 21 to 14 days.' },
          { documentId: 'doc_003', documentName: 'Product Strategy Q3.pdf', page: 24, excerpt: 'The roadmap defers the mobile offline mode to Q4 to protect delivery of the enterprise analytics module.' },
        ],
      },
    ],
  },
];
