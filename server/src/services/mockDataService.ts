import { EmailThread, UserProfile } from '../types/index.js';

export const DEMO_USER: UserProfile = {
  id: 'demo-user-12345',
  email: 'alex.morgan@enterprise.ai',
  name: 'Alex Morgan',
  picture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  isDemo: true
};

const initialThreads: EmailThread[] = [
  {
    id: 'thread-001',
    subject: 'URGENT: Q3 Product Roadmap Alignment & Security Review',
    snippet: 'Hi Alex, please review the attached revised security compliance checklist and finalize budget approval by Thursday 5:00 PM EST...',
    from: {
      name: 'Sarah Chen (VP of Engineering)',
      email: 'sarah.chen@enterprise.ai'
    },
    to: [
      { name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' },
      { name: 'Marcus Vance', email: 'marcus.vance@enterprise.ai' }
    ],
    date: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    labelIds: ['INBOX', 'IMPORTANT'],
    isUnread: true,
    isStarred: true,
    isArchived: false,
    isTrash: false,
    isSpam: false,
    priority: 'urgent',
    category: 'urgent',
    messageCount: 2,
    hasAttachments: true,
    messages: [
      {
        id: 'msg-001-1',
        threadId: 'thread-001',
        from: { name: 'Sarah Chen (VP of Engineering)', email: 'sarah.chen@enterprise.ai' },
        to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
        subject: 'URGENT: Q3 Product Roadmap Alignment & Security Review',
        date: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        snippet: 'Hi Alex, we need to quickly align on the SOC2 compliance timeline for Q3...',
        bodyText: `Hi Alex,\n\nWe need to urgently align on the SOC2 Type II compliance roadmap before our board meeting this Friday.\n\nPlease complete the following action items:\n1. Review the attached compliance audit doc and provide comments.\n2. Finalize the engineering budget sign-off by Thursday, 5:00 PM EST.\n3. Confirm whether Marcus is assigned to lead the OAuth 2.0 vulnerability patch.\n\nLet me know if we need a quick sync.\n\nBest,\nSarah Chen\nVP of Engineering`,
        bodyHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; line-height: 1.6;">
          <p>Hi <strong>Alex</strong>,</p>
          <p>We need to urgently align on the <strong>SOC2 Type II compliance roadmap</strong> before our board meeting this Friday.</p>
          <p>Please complete the following action items:</p>
          <ol style="margin-left: 20px; padding-left: 0;">
            <li><strong>Review</strong> the compliance audit doc and provide comments.</li>
            <li><strong>Finalize</strong> the engineering budget sign-off by <em>Thursday, 5:00 PM EST</em>.</li>
            <li><strong>Confirm</strong> whether Marcus is assigned to lead the OAuth 2.0 vulnerability patch.</li>
          </ol>
          <p>Let me know if we need a quick sync.</p>
          <br/>
          <p>Best regards,<br/><strong>Sarah Chen</strong><br/><span style="color: #64748b; font-size: 13px;">VP of Engineering &bull; Enterprise AI</span></p>
        </div>`,
        attachments: [
          { id: 'att-01', filename: 'SOC2_Compliance_Audit_Q3.pdf', mimeType: 'application/pdf', size: 2450000 },
          { id: 'att-02', filename: 'Engineering_Budget_2026.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', size: 780000 }
        ]
      },
      {
        id: 'msg-001-2',
        threadId: 'thread-001',
        from: { name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' },
        to: [{ name: 'Sarah Chen (VP of Engineering)', email: 'sarah.chen@enterprise.ai' }],
        subject: 'Re: URGENT: Q3 Product Roadmap Alignment & Security Review',
        date: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
        snippet: 'Thanks Sarah, reviewing the documents now. Marcus has already started on the OAuth patch...',
        bodyText: `Thanks Sarah,\n\nReviewing the audit document right now. Marcus has indeed initiated the OAuth 2.0 patch review. I will have the final budget numbers signed off by tomorrow morning ahead of your deadline.\n\nBest,\nAlex`,
        bodyHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; line-height: 1.6;">
          <p>Thanks Sarah,</p>
          <p>Reviewing the audit document right now. Marcus has indeed initiated the OAuth 2.0 patch review. I will have the final budget numbers signed off by tomorrow morning ahead of your deadline.</p>
          <br/>
          <p>Best,<br/>Alex</p>
        </div>`
      }
    ]
  },
  {
    id: 'thread-002',
    subject: '⚠️ SECURITY ALERT: Urgent Password Expiration & Immediate Re-Authentication',
    snippet: 'Dear Employee, your company single sign-on access will expire in 2 hours. Click here to verify your credentials immediately to avoid suspension...',
    from: {
      name: 'IT Support Helpdesk',
      email: 'security-support@enterprise-auth-service.xyz'
    },
    to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
    date: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    labelIds: ['INBOX', 'SPAM'],
    isUnread: true,
    isStarred: false,
    isArchived: false,
    isTrash: false,
    isSpam: false,
    priority: 'high',
    category: 'urgent',
    messageCount: 1,
    hasAttachments: false,
    messages: [
      {
        id: 'msg-002-1',
        threadId: 'thread-002',
        from: { name: 'IT Support Helpdesk', email: 'security-support@enterprise-auth-service.xyz' },
        to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
        subject: '⚠️ SECURITY ALERT: Urgent Password Expiration & Immediate Re-Authentication',
        date: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
        snippet: 'Dear Employee, your company single sign-on access will expire in 2 hours...',
        bodyText: `Dear Employee,\n\nOur system detected that your corporate single sign-on security certificates will expire in 2 hours. Failure to update immediately will result in complete account suspension and loss of access.\n\nClick the link below to verify your corporate credentials:\nhttp://enterprise-auth-service.xyz/login/verify?user=alex.morgan\n\nIT Global Security Team`,
        bodyHtml: `<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.5;">
          <div style="background-color: #fee2e2; border-left: 4px solid #ef4444; padding: 12px; margin-bottom: 16px;">
            <strong style="color: #991b1b;">Immediate Action Required:</strong> Your corporate session is expiring.
          </div>
          <p>Dear Employee,</p>
          <p>Our identity verification system detected that your single sign-on certificates will expire in <strong>2 hours</strong>. To prevent account termination, please re-authenticate immediately:</p>
          <p style="margin: 20px 0;">
            <a href="http://enterprise-auth-service.xyz/login/verify?user=alex.morgan" style="background-color: #dc2626; color: white; padding: 10px 18px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">VERIFY CREDENTIALS NOW</a>
          </p>
          <p style="font-size: 12px; color: #666;">If you did not request this, your account may be locked automatically within 24 hours.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;"/>
          <p style="font-size: 11px; color: #999;">Enterprise IT Automated Security Subsystem</p>
        </div>`
      }
    ]
  },
  {
    id: 'thread-003',
    subject: 'Mutual Non-Disclosure Agreement (NDA) & Intellectual Property Clause Revisions',
    snippet: 'Alex, attached is the revised reciprocal confidentiality agreement containing Section 4.2 indemnification clauses and perpetual carve-outs...',
    from: {
      name: 'Elena Rostova (Senior Legal Counsel)',
      email: 'elena.rostova@nexus-legal.com'
    },
    to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
    date: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    labelIds: ['INBOX'],
    isUnread: false,
    isStarred: true,
    isArchived: false,
    isTrash: false,
    isSpam: false,
    priority: 'normal',
    category: 'action_needed',
    messageCount: 1,
    hasAttachments: true,
    messages: [
      {
        id: 'msg-003-1',
        threadId: 'thread-003',
        from: { name: 'Elena Rostova (Senior Legal Counsel)', email: 'elena.rostova@nexus-legal.com' },
        to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
        subject: 'Mutual Non-Disclosure Agreement (NDA) & Intellectual Property Clause Revisions',
        date: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
        snippet: 'Alex, attached is the revised reciprocal confidentiality agreement...',
        bodyText: `Alex,\n\nWe have reviewed the redlined Mutual Non-Disclosure Agreement (MNDA) with Apex Labs.\n\nKey changes implemented in Section 4 (Confidential Information Carve-Outs):\n- Added explicit statutory whistleblower protection under 18 U.S.C. § 1833(b).\n- Limited surviving proprietary trade secret indemnity to a maximum duration of five (5) years post-termination.\n- Incorporated bilateral jurisdiction in Delaware Chancery Court.\n\nPlease execute via DocuSign or let us know if additional amendments are needed prior to counter-signing.\n\nRegards,\nElena Rostova, Esq.\nNexus Legal Partners`,
        bodyHtml: `<div style="font-family: Georgia, serif; color: #1f2937; line-height: 1.7;">
          <p>Dear Alex,</p>
          <p>We have reviewed the redlined <strong>Mutual Non-Disclosure Agreement (MNDA)</strong> with Apex Labs.</p>
          <p>Key revisions implemented in <em>Section 4 (Confidential Information Carve-Outs & Indemnification)</em>:</p>
          <ul>
            <li>Added explicit statutory whistleblower safe-harbor under <strong>18 U.S.C. &sect; 1833(b)</strong>.</li>
            <li>Limited surviving proprietary trade secret indemnity to a maximum duration of <strong>five (5) years</strong> post-termination.</li>
            <li>Incorporated reciprocal jurisdiction in <strong>Delaware Chancery Court</strong>.</li>
          </ul>
          <p>Please execute the signature block via DocuSign or notify legal counsel of any requested amendments prior to counter-signing.</p>
          <br/>
          <p>Respectfully,<br/><strong>Elena Rostova, Esq.</strong><br/><span style="color: #4b5563; font-size: 13px;">Senior Partner &bull; Nexus Legal Partners</span></p>
        </div>`,
        attachments: [
          { id: 'att-03', filename: 'Mutual_NDA_ApexLabs_Executed_v2.pdf', mimeType: 'application/pdf', size: 1890000 }
        ]
      }
    ]
  },
  {
    id: 'thread-004',
    subject: 'Google Cloud Platform: Monthly Billing Statement for Account #GCP-883921',
    snippet: 'Your invoice for Google Cloud Platform services for the period Aug 01 - Aug 31 is now ready for download. Total: $1,429.80...',
    from: {
      name: 'Google Cloud Billing',
      email: 'google-cloud-billing@google.com'
    },
    to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
    date: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    labelIds: ['INBOX'],
    isUnread: false,
    isStarred: false,
    isArchived: false,
    isTrash: false,
    isSpam: false,
    priority: 'low',
    category: 'billing',
    messageCount: 1,
    hasAttachments: true,
    messages: [
      {
        id: 'msg-004-1',
        threadId: 'thread-004',
        from: { name: 'Google Cloud Billing', email: 'google-cloud-billing@google.com' },
        to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
        subject: 'Google Cloud Platform: Monthly Billing Statement for Account #GCP-883921',
        date: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
        snippet: 'Your invoice for Google Cloud Platform services for Aug 01 - Aug 31 is ready...',
        bodyText: `Google Cloud\n\nHello Alex Morgan,\n\nYour invoice for Google Cloud Platform (Account: GCP-883921-ENTERPRISE) is now available.\n\nBilling Summary:\n- Vertex AI & Gemini APIs: $842.30\n- Cloud Run & Compute Engine: $394.50\n- Cloud Storage & Networking: $193.00\n---------------------------------------\nTotal Amount Due: $1,429.80\nPayment Method: Automatic credit card charge scheduled for Sep 02, 2026.\n\nThank you for choosing Google Cloud.`,
        bodyHtml: `<div style="font-family: -apple-system, Roboto, sans-serif; color: #202124; line-height: 1.5;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 20px;">
            <h2 style="color: #1a73e8; margin: 0;">Google Cloud</h2>
          </div>
          <p>Hello <strong>Alex Morgan</strong>,</p>
          <p>Your monthly invoice for account <code>GCP-883921-ENTERPRISE</code> has been finalized.</p>
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span>Vertex AI &amp; Gemini 2.0 Pro:</span> <strong>$842.30</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span>Cloud Run &amp; Compute Engine:</span> <strong>$394.50</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span>Cloud Storage &amp; BigQuery:</span> <strong>$193.00</strong>
            </div>
            <hr style="border: none; border-top: 1px dashed #cbd5e1; margin: 10px 0;"/>
            <div style="display: flex; justify-content: space-between; font-size: 16px; font-weight: bold; color: #0f172a;">
              <span>Total Amount:</span> <span style="color: #2563eb;">$1,429.80 USD</span>
            </div>
          </div>
          <p style="font-size: 13px; color: #64748b;">Scheduled automatic charge date: <strong>September 2, 2026</strong>.</p>
        </div>`,
        attachments: [
          { id: 'att-04', filename: 'GoogleCloud_Invoice_AUG2026.pdf', mimeType: 'application/pdf', size: 420000 }
        ]
      }
    ]
  },
  {
    id: 'thread-005',
    subject: '🚀 DevPulse Weekly #142: Gemini 2.0 Developer Breakthroughs & Agentic AI',
    snippet: 'This week in DevPulse: Exploring agentic workflows with Google Gemini SDK, building ultra-fast React UIs, and real-time streaming tips...',
    from: {
      name: 'DevPulse Newsletter',
      email: 'newsletter@devpulse.tech'
    },
    to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
    date: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    labelIds: ['INBOX'],
    isUnread: false,
    isStarred: false,
    isArchived: false,
    isTrash: false,
    isSpam: false,
    priority: 'low',
    category: 'newsletter',
    messageCount: 1,
    hasAttachments: false,
    messages: [
      {
        id: 'msg-005-1',
        threadId: 'thread-005',
        from: { name: 'DevPulse Newsletter', email: 'newsletter@devpulse.tech' },
        to: [{ name: 'Alex Morgan', email: 'alex.morgan@enterprise.ai' }],
        subject: '🚀 DevPulse Weekly #142: Gemini 2.0 Developer Breakthroughs & Agentic AI',
        date: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
        snippet: 'This week in DevPulse: Exploring agentic workflows with Google Gemini...',
        bodyText: `DevPulse Weekly #142\n\nTop Stories This Week:\n1. Building autonomous agents with Gemini 2.0 Flash\n2. Modern React state patterns in 2026\n3. Zero-trust email architecture best practices\n\nRead more at devpulse.tech/issue-142`,
        bodyHtml: `<div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #334155; line-height: 1.6; max-width: 600px;">
          <h1 style="color: #6366f1; font-size: 22px; margin-bottom: 8px;">DevPulse Weekly #142</h1>
          <p style="color: #64748b; font-size: 14px;">Your weekly curated engineering intelligence digest.</p>
          <div style="background: #f1f5f9; border-radius: 8px; padding: 14px; margin: 16px 0;">
            <h3 style="margin-top: 0; color: #0f172a;">🔥 Top Stories This Week</h3>
            <ul style="padding-left: 20px; margin-bottom: 0;">
              <li><strong>Agentic Workflows with Gemini 2.0 Flash:</strong> How modern agents execute complex orchestration.</li>
              <li><strong>Secure Email Sandboxing:</strong> Best practices in DOMPurify and iframe virtualization.</li>
              <li><strong>High-Performance UI rendering:</strong> Optimizing React Query caching layers.</li>
            </ul>
          </div>
          <p><a href="https://devpulse.tech" style="color: #6366f1; text-decoration: none; font-weight: 600;">Read the full newsletter on the web &rarr;</a></p>
        </div>`
      }
    ]
  }
];

class MockDataService {
  private threads: EmailThread[] = JSON.parse(JSON.stringify(initialThreads));

  public getThreads(options: {
    q?: string;
    labelIds?: string;
    maxResults?: number;
    pageToken?: string;
  }) {
    let list = [...this.threads];

    const label = options.labelIds?.toUpperCase();
    if (label === 'STARRED') {
      list = list.filter((t) => t.isStarred && !t.isTrash);
    } else if (label === 'SENT') {
      list = list.filter((t) => t.from.email === DEMO_USER.email && !t.isTrash);
    } else if (label === 'TRASH') {
      list = list.filter((t) => t.isTrash);
    } else if (label === 'SPAM') {
      list = list.filter((t) => t.isSpam && !t.isTrash);
    } else if (label === 'ARCHIVE') {
      list = list.filter((t) => t.isArchived && !t.isTrash);
    } else {
      // Default to INBOX
      list = list.filter((t) => !t.isArchived && !t.isTrash && !t.isSpam);
    }

    if (options.q && options.q.trim()) {
      const query = options.q.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.subject.toLowerCase().includes(query) ||
          t.snippet.toLowerCase().includes(query) ||
          t.from.name.toLowerCase().includes(query) ||
          t.from.email.toLowerCase().includes(query)
      );
    }

    // Calculate unread counts
    const unreadCounts: Record<string, number> = {
      INBOX: this.threads.filter((t) => !t.isArchived && !t.isTrash && !t.isSpam && t.isUnread).length,
      STARRED: this.threads.filter((t) => t.isStarred && !t.isTrash && t.isUnread).length,
      SENT: 0,
      ARCHIVE: this.threads.filter((t) => t.isArchived && !t.isTrash && t.isUnread).length,
      TRASH: this.threads.filter((t) => t.isTrash && t.isUnread).length,
      SPAM: this.threads.filter((t) => t.isSpam && !t.isTrash && t.isUnread).length
    };

    return {
      threads: list,
      unreadCounts,
      total: list.length
    };
  }

  public getThreadById(id: string): EmailThread | null {
    const thread = this.threads.find((t) => t.id === id);
    return thread ? JSON.parse(JSON.stringify(thread)) : null;
  }

  public updateAction(id: string, action: string): EmailThread | null {
    const thread = this.threads.find((t) => t.id === id);
    if (!thread) return null;

    switch (action.toLowerCase()) {
      case 'read':
        thread.isUnread = false;
        break;
      case 'unread':
        thread.isUnread = true;
        break;
      case 'star':
        thread.isStarred = true;
        break;
      case 'unstar':
        thread.isStarred = false;
        break;
      case 'archive':
        thread.isArchived = true;
        break;
      case 'unarchive':
        thread.isArchived = false;
        break;
      case 'trash':
        thread.isTrash = true;
        break;
      case 'untrash':
        thread.isTrash = false;
        break;
      case 'spam':
        thread.isSpam = true;
        break;
    }

    return JSON.parse(JSON.stringify(thread));
  }

  public sendEmail(payload: {
    to: string;
    subject: string;
    body: string;
    threadId?: string;
  }): { success: boolean; messageId: string; threadId: string } {
    const messageId = `msg-${Date.now()}`;
    const targetThreadId = payload.threadId || `thread-${Date.now()}`;

    const newMessage = {
      id: messageId,
      threadId: targetThreadId,
      from: { name: DEMO_USER.name, email: DEMO_USER.email },
      to: [{ name: payload.to.split('@')[0], email: payload.to }],
      subject: payload.subject,
      date: new Date().toISOString(),
      snippet: payload.body.substring(0, 120),
      bodyText: payload.body,
      bodyHtml: `<div style="font-family: sans-serif; line-height: 1.6;">${payload.body.replace(/\n/g, '<br/>')}</div>`
    };

    let thread = this.threads.find((t) => t.id === targetThreadId);
    if (thread) {
      thread.messages = thread.messages || [];
      thread.messages.push(newMessage);
      thread.messageCount = thread.messages.length;
      thread.snippet = newMessage.snippet;
      thread.date = newMessage.date;
    } else {
      const newThread: EmailThread = {
        id: targetThreadId,
        subject: payload.subject,
        snippet: newMessage.snippet,
        from: { name: DEMO_USER.name, email: DEMO_USER.email },
        to: [{ name: payload.to.split('@')[0], email: payload.to }],
        date: newMessage.date,
        labelIds: ['SENT'],
        isUnread: false,
        isStarred: false,
        isArchived: false,
        isTrash: false,
        isSpam: false,
        priority: 'normal',
        category: 'updates',
        messageCount: 1,
        hasAttachments: false,
        messages: [newMessage]
      };
      this.threads.unshift(newThread);
    }

    return {
      success: true,
      messageId,
      threadId: targetThreadId
    };
  }

  public resetDemoData() {
    this.threads = JSON.parse(JSON.stringify(initialThreads));
  }
}

export const mockDataService = new MockDataService();
