import type { Finding, SampleReport } from '@/data/sample-report'
import { attack, commonRules, cwe, distribution, rating, versions } from './shared'

/** SAMPLE: "Meridian Cooperative Bank — FICTIONAL", objective-based red team. */
export const report: SampleReport = {
  client: 'Meridian Cooperative Bank — FICTIONAL',
  clientShort: 'Meridian Cooperative Bank',
  title: 'Red Team Engagement & Adversary Simulation',
  reportId: 'KN-SAMPLE-2026-025',
  classification: 'SAMPLE — fictional company, for demonstration only',
  testWindow: '1 June – 10 July 2026 (6 weeks)',
  reportDate: '20 July 2026',
  retestDate: '15 September 2026 (purple-team replay)',
  versions: versions('17 Jul 2026', '20 Jul 2026', '15 Sep 2026'),
  distribution: distribution('Meridian Cooperative Bank', [
    { role: 'CISO, Meridian Cooperative Bank (white team lead)', copy: 'Full report' },
    { role: 'SOC Manager, Meridian Cooperative Bank', copy: 'Full report after the exercise ended' },
    { role: 'Board Risk Committee', copy: 'Executive summary' },
  ]),
  overallBefore: 'Critical',
  overallAfter: 'Medium',
  summary: [
    'Meridian Cooperative Bank asked Kunal Namdas to test whether a motivated financially driven group could reach its payment approval system without being stopped. Only the CISO and one SOC lead (the white team) knew about the exercise. Objective: obtain approver rights in the payments workflow, using dummy transactions only.',
    'The objective was reached on day 19. Initial access came from an adversary-in-the-middle phishing page that captured a session cookie despite MFA. From one helpdesk mailbox, a self-service password reset flow, a reused local admin password and an over-privileged service account led to the payments approval group. The SOC detected 2 of 14 key actions; the first detection came on day 17 and was closed as a false positive.',
    'The purple-team replay on 15 September 2026 showed 11 of 14 actions now detected, with time to detect down from 17 days to 38 minutes. Five findings, one critical and three high, describe the gaps that made the path possible.',
  ],
  keyRecommendations: [
    'Move privileged and payment users to phishing-resistant MFA (FIDO2 keys).',
    'Require identity verification beyond email for helpdesk-assisted resets.',
    'Deploy LAPS and remove shared local admin passwords.',
    'Put payment approval behind a separate tier with just-in-time access.',
    'Turn the attack timeline into detection use-cases and test them every quarter.',
  ],
  scope: {
    inScope: [
      { asset: 'People and email', type: 'Targeted phishing of 25 staff named by the white team' },
      { asset: 'meridian.example external surface', type: 'Remote access, M365 tenant, public web' },
      { asset: 'corp.meridian.example', type: 'Active Directory, endpoints, internal applications' },
      {
        asset: 'Payments workflow (staging mirror)',
        type: 'Objective: approver rights; dummy transactions only',
      },
    ],
    outOfScope: [
      'Real customer funds and accounts',
      'Physical intrusion',
      'Denial-of-service',
      'Third-party core banking vendor',
    ],
    roles: ['External financially motivated group (emulated)'],
    rules: [
      'White team could stop the exercise at any time; daily check-ins with the CISO.',
      'No real money movement: the objective was proven on the staging mirror with a dummy transaction.',
      'Implants were custom-built, registered with the white team and removed at the end (removal verified).',
      ...commonRules,
    ],
  },
  methodology: [
    {
      name: 'MITRE ATT&CK (Enterprise)',
      use: 'Every action logged with its technique ID for the detection timeline.',
      href: 'https://attack.mitre.org/',
    },
    {
      name: 'TIBER-EU / CBEST-style objectives',
      use: 'Threat-led, objective-based scenario agreed with the white team.',
      href: 'https://www.ecb.europa.eu/paym/cyber-resilience/tiber-eu/html/index.en.html',
    },
    {
      name: 'MITRE ATT&CK Navigator',
      use: 'Coverage heat-map for the SOC, before and after the replay.',
      href: 'https://mitre-attack.github.io/attack-navigator/',
    },
  ],
  phases: [
    {
      name: 'Threat intel & plan',
      days: 'Week 1',
      body: 'Emulated group profile, objectives, white-team rules, infrastructure.',
    },
    { name: 'Initial access', days: 'Weeks 2–3', body: 'Phishing with MFA bypass, external attack surface.' },
    {
      name: 'Escalate & move',
      days: 'Weeks 3–5',
      body: 'Credential access, lateral movement, privilege escalation.',
    },
    { name: 'Objective', days: 'Week 5', body: 'Approver rights proven on the staging payments mirror.' },
    {
      name: 'Report & replay',
      days: 'Week 6 + Sep',
      body: 'Attack and detection timeline, debrief, purple-team replay.',
    },
  ],
  rating,
  roadmap: [
    {
      when: '0–14 days',
      title: 'Remove the shortcut to payments',
      items: ['F-01 FIDO2 for payment approvers and admins', 'F-04 Remove svc-payreport from approver group'],
    },
    {
      when: '15–60 days',
      title: 'Slow attackers down',
      items: ['F-02 Helpdesk reset verification', 'F-03 LAPS on all endpoints'],
    },
    {
      when: '61–120 days',
      title: 'See them sooner',
      items: ['F-05 Detection use-cases from the timeline', 'Quarterly purple-team replays'],
    },
  ],
}

export const findings: Finding[] = [
  {
    id: 'F-01',
    title: 'Adversary-in-the-middle phishing bypasses push MFA and steals a session',
    risk: 'critical',
    cvss: {
      score: 9.3,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:H/SI:H/SA:N',
      severity: 'critical',
    },
    riskRationale:
      'Kept at Critical: one click by one of 25 targets was enough; 4 of 25 entered credentials and approved MFA.',
    likelihood: 4,
    impact: 5,
    asset: 'Microsoft 365 sign-in (meridian.example tenant)',
    category: 'Phishing with MFA bypass · ATT&CK T1566.002, T1539 · CWE-308',
    description:
      'Push-notification MFA approves the sign-in, but a reverse-proxy phishing page captures the resulting session cookie, which can be replayed from another device.',
    poc: {
      steps: [
        'Send a “payroll policy acknowledgement” email from a look-alike domain (approved by the white team).',
        'The target signs in through the proxy page and approves the push prompt.',
        'Replay the captured cookie from the operator machine and open the mailbox.',
      ],
      mockup: {
        kind: 'table',
        title: 'Phishing campaign results (white-team view)',
        columns: ['Stage', 'Count', 'Of 25'],
        rows: [
          ['Email opened', '19', '76%'],
          ['Link clicked', '9', '36%'],
          ['Credentials + MFA approved', '4', '16%'],
          ['Reported to SOC', '1', '4%'],
        ],
        highlightRow: 2,
      },
      caption: 'Campaign funnel; individual targets are not named in the report.',
    },
    impactText:
      'Push MFA gives a false sense of safety. Any session captured this way gives full mailbox and SharePoint access as the user.',
    remediation: [
      'Phishing-resistant MFA (FIDO2/passkeys) for admins, helpdesk and payment staff first.',
      'Conditional Access: compliant device required; token protection where supported.',
      'Make reporting phishing one click and reward it.',
    ],
    references: [
      { name: 'ATT&CK T1539 Steal Web Session Cookie', href: attack('T1539') },
      {
        name: 'CISA: Implementing Phishing-Resistant MFA',
        href: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf',
      },
    ],
    retest: { status: 'Fixed', note: 'FIDO2 enforced for 210 privileged and payment users; replay blocked.' },
  },
  {
    id: 'F-02',
    title: 'Helpdesk password reset trusts information from the user’s own mailbox',
    risk: 'high',
    cvss: {
      score: 7.6,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale: 'Kept at High: turned one mailbox into a second, more privileged account.',
    likelihood: 4,
    impact: 4,
    asset: 'IT self-service reset portal + helpdesk call process',
    category: 'Weak identity verification · CWE-640 · ATT&CK T1098',
    description:
      'The reset flow asks for employee ID and date of joining, both found in the phished user’s HR emails, then sends the code to that mailbox.',
    poc: {
      steps: [
        'Search the mailbox for an HR welcome letter.',
        'Use the details to reset the password of a branch IT admin (white-team approved target).',
      ],
      mockup: {
        kind: 'browser',
        url: 'https://reset.meridian.example',
        heading: 'Password reset — verify your identity',
        lines: [
          'Employee ID: [[MCB-0XXX]]',
          'Date of joining: [[14/03/2019]]',
          'Code sent to [[branch.it]]@meridian.example',
        ],
        alert: 'Password changed successfully',
      },
      caption: 'Knowledge-based checks answered from stolen email.',
    },
    impactText: 'Anyone with one mailbox can take over other accounts, including IT staff.',
    remediation: [
      'Verify identity by video call or manager approval for privileged accounts.',
      'Never send reset codes to the mailbox being reset.',
    ],
    references: [{ name: 'CWE-640: Weak Password Recovery Mechanism', href: cwe(640) }],
    retest: { status: 'Fixed', note: 'Manager approval + video verification for IT and finance staff.' },
  },
  {
    id: 'F-03',
    title: 'Same local administrator password on 1,100 endpoints',
    risk: 'high',
    cvss: {
      score: 8.6,
      vector: 'CVSS:4.0/AV:A/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale: 'Kept at High: enabled lateral movement to every branch workstation.',
    likelihood: 5,
    impact: 4,
    asset: 'Local account “mcbadmin” on Windows endpoints',
    category: 'Credential reuse · CWE-521 · ATT&CK T1078.003, T1021.002',
    description:
      'The branch IT admin’s laptop had the local admin hash in memory; the same password works on all endpoints imaged since 2021.',
    poc: {
      steps: [
        'Dump the local hash on the branch IT laptop.',
        'Validate it against a sample of 20 endpoints (approved).',
      ],
      mockup: {
        kind: 'terminal',
        title: 'Operator · via implant',
        lines: [
          '$ nxc smb targets-sample.txt -u mcbadmin -H [[aad3b435…]] --local-auth',
          'SMB  10.20.[[4.18]]   [+] mcbadmin (Pwn3d!)',
          'SMB  10.31.[[2.77]]   [+] mcbadmin (Pwn3d!)',
          '… 20/20 hosts',
        ],
      },
      caption: 'One hash, admin on every sampled endpoint.',
    },
    impactText: 'One compromised workstation means every workstation, including the payments team’s.',
    remediation: [
      'Deploy Windows LAPS; rotate all local admin passwords.',
      'Block local accounts from network logon by GPO.',
    ],
    references: [{ name: 'ATT&CK T1078.003 Local Accounts', href: attack('T1078.003') }],
    retest: { status: 'Fixed', note: 'LAPS on 1,094 of 1,100 endpoints; remaining 6 retired.' },
  },
  {
    id: 'F-04',
    title: 'Reporting service account is a member of the payment approvers group',
    risk: 'high',
    cvss: {
      score: 8.6,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale:
      'Kept at High: the last step to the objective; the password was in a script on a file share.',
    likelihood: 4,
    impact: 5,
    asset: 'svc-payreport (AD) → group PAY-APPROVERS-L2',
    category: 'Excessive privilege · CWE-250 · ATT&CK T1552.001',
    description:
      'A reporting service account was added to the approvers group “temporarily” in 2023. Its password sat in a PowerShell script on a share readable by IT staff.',
    poc: {
      steps: [
        'Search shares for credentials from the branch IT session.',
        'Log in to the staging payments mirror as svc-payreport and approve a dummy transaction.',
      ],
      mockup: {
        kind: 'browser',
        url: 'https://payments-staging.meridian.example/approvals',
        heading: 'Pending approvals (L2)',
        lines: ['TXN-[[DUMMY-0001]] · INR 1.00 · test beneficiary', 'Approved by svc-payreport · 14:22 IST'],
      },
      caption: 'Objective reached on the staging mirror with a 1-rupee dummy transaction.',
    },
    impactText: 'An attacker with this account could approve payments in production.',
    remediation: [
      'Remove the account from the approvers group; rotate its password; move secrets to a vault.',
      'Just-in-time approval rights with dual control.',
    ],
    references: [{ name: 'ATT&CK T1552.001 Credentials In Files', href: attack('T1552.001') }],
    retest: { status: 'Fixed', note: 'Removed from group; secret vaulted; quarterly group review added.' },
  },
  {
    id: 'F-05',
    title: 'SOC detected 2 of 14 key attack actions during the exercise',
    risk: 'medium',
    cvss: { score: 0, vector: 'Not scored (detection gap)', severity: 'info' },
    riskRationale:
      'Rated Medium: not a vulnerability by itself, but it let every other finding play out unseen for 17 days.',
    likelihood: 4,
    impact: 3,
    asset: 'SOC / SIEM / EDR detection coverage',
    category: 'Detection gap · ATT&CK coverage',
    description:
      'EDR alerted on credential dumping (closed as false positive) and on one share search. Phishing, cookie replay, reset abuse, lateral movement and approval were not detected.',
    poc: {
      steps: [
        'Compare the operator log with SOC alerts after the exercise.',
        'Replay each action with the SOC watching in September.',
      ],
      mockup: {
        kind: 'table',
        title: 'Detection timeline (excerpt)',
        columns: ['Day', 'Action (ATT&CK)', 'June', 'Sept replay'],
        rows: [
          ['3', 'Cookie replay (T1539)', 'missed', 'detected'],
          ['9', 'Reset abuse (T1098)', 'missed', 'detected'],
          ['14', 'LSASS dump (T1003.001)', 'alert, closed FP', 'detected'],
          ['19', 'Payment approval', 'missed', 'missed'],
        ],
        highlightRow: 3,
      },
      caption: 'Before and after the purple-team replay.',
    },
    impactText:
      'Without detection, the bank relies entirely on prevention, which this exercise showed can be bypassed.',
    remediation: [
      'Build use-cases for each missed action; alert on approvals by service accounts.',
      'Replay the timeline quarterly.',
    ],
    references: [
      { name: 'MITRE ATT&CK Navigator', href: 'https://mitre-attack.github.io/attack-navigator/' },
    ],
    retest: { status: 'Open', note: '11 of 14 actions now detected; approval anomaly rule in development.' },
  },
]
