import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const networkInternal: ServiceContent = {
  path: '/cybersecurity/penetration-testing/network/internal',
  keyword: 'internal network penetration testing',
  serviceType: 'Internal network penetration testing',
  category: 'Penetration testing',
  shortName: 'Internal network pentest',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
    { name: 'Network', path: '/cybersecurity/penetration-testing/network' },
    { name: 'Internal', path: '/cybersecurity/penetration-testing/network/internal' },
  ],
  meta: {
    title: 'Internal Network Penetration Testing | Kunal Namdas',
    description:
      'Internal network penetration testing from an assumed-breach foothold: Active Directory attack paths, lateral movement and segmentation, remote or on-site.',
  },
  ctaLabel: 'Get your internal pentest quote',
  contactService: 'Network pentest',

  hero: {
    eyebrow: 'Internal network penetration testing · assumed breach',
    title: 'Internal network penetration testing: how far one compromised laptop can go',
    highlight: 'one compromised laptop',
    intro:
      'Phishing works. Sooner or later, someone inside your network will run something they should not. Internal network penetration testing starts from exactly that moment: a single user account or device inside your network. I then show how an attacker would move from that foothold to domain admin, backups, finance systems or the plant floor, and which controls would have stopped them.',
    facts: [
      { label: 'Typical duration', value: '5–10 testing days' },
      { label: 'Starting point', value: 'Standard user or device' },
      { label: 'Focus', value: 'Active Directory · segmentation' },
      { label: 'Delivery', value: 'Remote VM or on-site' },
    ],
    illustration: 'network-internal',
    illustrationAlt:
      'Internal network penetration testing illustration: an attack path from a compromised workstation on a flat network to the domain controller',
  },

  overview: {
    title: 'What internal network penetration testing is',
    body: [
      'An internal network penetration test simulates an attacker who has already got a foothold inside your environment. That could be malware on an employee laptop, a stolen VPN account, a malicious insider or a contractor plugged into a meeting-room port. The question is not "can they get in?" but "once in, what can they reach, and how fast?"',
      'I usually start with the access a normal employee would have: a domain-joined machine or a standard user account and a network connection. From there I enumerate what that identity can see, harvest credentials where the environment allows it, and follow trust relationships through Active Directory, file shares, management tools and servers.',
      'In Windows-centric environments the decisive battleground is Active Directory. Service accounts with weak passwords, excessive delegation rights, misconfigured certificate templates, stale admin sessions and local administrator passwords reused across machines are the stepping stones I see most often. Individually they look minor. Chained together, they turn a single phished user into control of the entire domain.',
      'The result is a clear attack-path narrative, with every step mapped to MITRE ATT&CK, plus an honest view of what your monitoring did and did not detect. That makes the report useful to your IT team, your security operations provider and your leadership at the same time.',
    ],
    glance: [
      { label: 'Best for', value: 'Organisations with Active Directory, offices or plants' },
      { label: 'Access needed', value: 'Domain user account and a network connection or test VM' },
      { label: 'Objectives', value: 'Domain admin, crown-jewel systems, backups, OT boundary' },
      { label: 'Detection view', value: 'Optional: I log timestamps so your SOC can review alerts' },
      { label: 'On-site', value: 'On request; remote by default' },
    ],
  },

  scenarios: [
    {
      title: 'Poisoned name resolution',
      setup: 'Assumed breach: one laptop on the office network.',
      steps: [
        'Listen for LLMNR and NBT-NS broadcasts',
        'Answer as the requested server and capture hashes',
        'Relay them to a server without SMB signing',
      ],
      impact: 'Admin access to file servers within the first hour.',
      ids: ['T1557.001'],
    },
    {
      title: 'Kerberoast to backups',
      setup: 'Windows domain with a backup service account.',
      steps: [
        'Request service tickets for accounts with SPNs',
        "Crack the backup account's password offline",
        "Log in to the backup server, which holds every machine's data",
      ],
      impact: 'The backups meant for recovery become the fastest path to everything.',
      ids: ['T1558.003'],
    },
    {
      title: 'Flat network, open database',
      setup: 'Office, server and production networks share one VLAN.',
      steps: [
        'Scan from the guest Wi-Fi segment',
        'Reach the production database port directly',
        'Log in with a default or reused password',
      ],
      impact: "Customer data reachable from a visitor's laptop.",
      ids: ['T1021', 'T1078'],
    },
  ],

  risks: {
    title: 'The perimeter is not the last line of defence',
    intro:
      'Most damaging incidents involve lateral movement after initial access. An internal test measures how resilient you are once prevention fails.',
    items: [
      {
        title: 'Domain-wide ransomware',
        body: 'With domain admin, attackers can push encryption to every server and workstation at once. Delaying or blocking that step changes the outcome of an incident.',
      },
      {
        title: 'Backup destruction',
        body: 'Backup consoles reachable with domain credentials are usually wiped or encrypted before the ransom note appears.',
      },
      {
        title: 'Financial fraud',
        body: 'Access to finance shares, ERP and payment workflows enables invoice fraud and payment diversion, not just disruption.',
      },
      {
        title: 'Insider threat',
        body: 'Employees and contractors already have the foothold. Excessive access and flat networks magnify the harm they can do.',
      },
      {
        title: 'Plant downtime',
        body: 'Where office and production networks are not properly separated, IT incidents spread to OT and stop production.',
      },
      {
        title: 'Slow detection',
        body: 'If your monitoring does not see credential theft and lateral movement, attackers have days or weeks inside before anyone notices.',
      },
    ],
  },

  checklist: {
    title: 'What I test on the inside',
    intro:
      'Internal testing is driven by attack paths, not a static list. These are the areas I work through to find them.',
    groups: [
      {
        title: 'Active Directory attack paths',
        items: [
          'Attack-path mapping with BloodHound',
          'Kerberoasting and AS-REP roasting',
          'Unconstrained, constrained and resource-based delegation',
          'ACL abuse: GenericAll, WriteDACL, AddMember and similar rights',
          'AD Certificate Services (ESC1 to ESC8 class) misconfigurations',
        ],
      },
      {
        title: 'Credential exposure',
        items: [
          'Password spraying against the domain policy',
          'Local admin password reuse and LAPS coverage',
          'Credentials in file shares, scripts, GPP and config files',
          'NTLM relay and name-resolution poisoning',
          'Cached and in-memory credentials on reachable hosts',
        ],
      },
      {
        title: 'Lateral movement',
        items: [
          'Remote management exposure: SMB, WinRM, RDP, WMI',
          'Admin sessions on lower-tier machines',
          'Jump-host and privileged access workstation design',
          'Remote support and RMM tool exposure',
          'Linux and Unix trust: SSH keys, sudo rights',
        ],
      },
      {
        title: 'Segmentation',
        items: [
          'User VLAN access to servers, databases and management networks',
          'Access to backup infrastructure and hypervisors',
          'IT to OT and DMZ boundary rules',
          'Guest and IoT network isolation',
          'Branch and site-to-site VPN trust',
        ],
      },
      {
        title: 'Infrastructure services',
        items: [
          'Unpatched servers with practical exploits',
          'SMB signing, LDAP signing and channel binding',
          'Database, middleware and application server defaults',
          'Printers, cameras and building systems',
          'Internal web applications and admin consoles',
        ],
      },
      {
        title: 'Detection & response (optional)',
        items: [
          'Timestamped activity log for SOC correlation',
          'Which techniques triggered alerts and which did not',
          'EDR coverage gaps on servers and workstations',
          'Log sources missing for key events',
          'Recommendations for high-value detections',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I run an internal pentest',
    intro:
      'Assumed-breach testing has to be realistic without being reckless. Every step is planned with your IT team.',
    steps: [
      {
        title: 'Agree objectives and access',
        body: 'I agree what success looks like, such as domain admin or access to finance data, and the starting access I will receive.',
      },
      {
        title: 'Deploy the foothold',
        body: 'I connect through a hardened test VM, a shipped device or on-site equipment, configured with your network team.',
      },
      {
        title: 'Situational awareness',
        body: 'Low-noise enumeration of the domain, network ranges, shares and trust relationships available to the starting identity.',
      },
      {
        title: 'Credential access',
        body: 'Approved techniques for obtaining further credentials, from weak service-account passwords to exposed secrets on shares.',
      },
      {
        title: 'Escalation and movement',
        body: 'I follow the most direct realistic path to each objective, documenting every hop and the control that would have blocked it.',
      },
      {
        title: 'Objective proof',
        body: 'Access to agreed targets is proven with minimal, non-destructive evidence such as a screenshot or file listing.',
      },
      {
        title: 'Clean-up, report and retest',
        body: 'Accounts and artefacts created during testing are removed and listed, then findings are reported and retested after fixes.',
      },
    ],
    standards: [
      {
        name: 'MITRE ATT&CK (Enterprise)',
        note: 'Every technique in the attack path is mapped.',
        href: 'https://attack.mitre.org/',
      },
      { name: 'PTES', note: 'Phases and rules of engagement.', href: 'http://www.pentest-standard.org/' },
      {
        name: 'NIST SP 800-115',
        note: 'Testing techniques and safeguards.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
      { name: 'Microsoft enterprise access model', note: 'Reference for admin tiering recommendations.' },
    ],
  },

  tools: {
    intro:
      'The tooling is well known; the skill is in choosing safe techniques for a live business network and recognising which small weaknesses chain together.',
    items: [
      { name: 'BloodHound / SharpHound', use: 'Mapping privilege paths in Active Directory' },
      { name: 'NetExec', use: 'Credential validation and protocol checks at scale' },
      { name: 'Impacket', use: 'Kerberos, SMB and LDAP protocol testing' },
      { name: 'Certipy', use: 'Certificate services attack paths' },
      { name: 'Responder / ntlmrelayx', use: 'Poisoning and relay checks, only with approval' },
      { name: 'Hashcat', use: 'Offline password strength testing' },
      { name: 'Nmap', use: 'Internal discovery and segmentation checks' },
      { name: 'PingCastle-style review', use: 'AD hygiene baseline' },
    ],
    note: 'Password cracking is performed offline on my own hardware. Cracked passwords are never written in the report in full.',
  },

  deliverables: {
    title: 'From foothold to fix, step by step',
    intro:
      'The internal report is built around attack paths, so you can break the chain at the cheapest and most effective points.',
    items: [
      {
        title: 'Executive summary',
        body: 'Time to domain admin, crown-jewel access achieved and the top five structural fixes.',
      },
      {
        title: 'Attack-path diagrams',
        body: 'Visual chains from the starting identity to each objective, with the controls that would break them.',
      },
      {
        title: 'Detailed findings',
        body: 'Evidence, affected objects and hosts, CVSS v4.0 and specific AD or network remediation.',
      },
      {
        title: 'Detection notes',
        body: 'Optional timeline so your SOC or MSSP can check which actions were seen.',
      },
      { title: 'Retest report and letter', body: 'Confirmation that the key paths are closed after fixes.' },
    ],
    mockup: {
      kind: 'chain',
      title: 'assumed breach · ad.example.local',
      steps: [
        {
          time: '00:00',
          tactic: 'Foothold',
          action: 'Standard user on a domain-joined laptop',
          detected: false,
        },
        {
          time: '00:45',
          tactic: 'Discovery',
          action: 'BloodHound path: user → helpdesk group → server admins',
          detected: false,
        },
        {
          time: '02:10',
          tactic: 'Credential access',
          action: 'Certificate template allows enrolment as any user',
          detected: false,
        },
        {
          time: '02:25',
          tactic: 'Privilege escalation',
          action: 'Certificate issued for a Domain Admin account',
          detected: false,
        },
        {
          time: '03:00',
          tactic: 'Objective',
          action: 'Backup console and finance share accessible',
          detected: true,
        },
      ],
    },
    mockupCaption:
      'Example attack-path timeline from a fictional assumed-breach test: domain admin in under three hours through a certificate-template misconfiguration.',
  },

  timeline: {
    title: 'A typical internal engagement',
    intro: 'For one Active Directory forest and one to two main sites.',
    phases: [
      {
        when: 'Week 0',
        title: 'Plan and connect',
        body: 'Objectives, rules of engagement, starting access and test device deployed.',
      },
      {
        when: 'Days 1–3',
        title: 'Enumerate and harvest',
        body: 'Domain mapping, credential access and segmentation checks.',
      },
      {
        when: 'Days 4–8',
        title: 'Escalate and prove',
        body: 'Attack paths followed to objectives, with evidence and clean-up.',
      },
      {
        when: 'Days 9–10',
        title: 'Report and readout',
        body: 'Attack paths presented to IT, security and leadership.',
      },
      { when: 'Within 90 days', title: 'Retest', body: 'Structural and quick-win fixes verified.' },
    ],
  },

  engagement: {
    intro: 'Internal posture changes with every new admin, server and exception. Re-test regularly.',
    models: [
      {
        name: 'Annual assumed-breach test',
        bestFor: 'Most organisations with AD',
        body: 'A full internal test every year, with report, readout and retest, timed before your audit or insurance renewal.',
      },
      {
        name: 'Test plus AD hardening support',
        bestFor: 'Teams fixing structural issues',
        body: 'An internal test followed by hands-on guidance as you implement tiering, LAPS, certificate services fixes and segmentation.',
      },
      {
        name: 'Purple-team exercise',
        bestFor: 'Organisations with a SOC or MSSP',
        body: 'I run techniques step by step with your defenders watching, so every gap in detection is tuned on the spot.',
      },
    ],
  },

  compliance: {
    intro: 'Internal testing provides evidence that is hard to obtain any other way.',
    items: [
      {
        name: 'PCI DSS v4.0',
        how: 'Internal penetration testing and segmentation testing of the cardholder data environment under Requirement 11.4.',
      },
      { name: 'ISO 27001:2022', how: 'Evidence for Annex A 8.2 (privileged access), 8.8, 8.20 and 8.22.' },
      {
        name: 'RBI & SEBI CSCRF',
        how: 'Infrastructure VAPT for regulated entities. Where an empanelled auditor is required, I flag it at scoping.',
      },
      { name: 'NIST CSF 2.0', how: 'Tests Protect and Detect outcomes with real attack techniques.' },
      {
        name: 'CERT-In directions',
        how: 'Supports incident readiness and logging expectations with evidence of what is detected.',
      },
      {
        name: 'Cyber insurance',
        how: 'Many insurers now ask about AD hardening, MFA on admin access and recent internal testing.',
      },
    ],
  },

  caseStudy: cases.manufacturingAd,

  faqs: [
    {
      question: 'What access do you need for an internal network pentest?',
      answer:
        'Typically a standard domain user account and a network connection, either through a virtual machine in your environment, a small device I ship, or on-site equipment. I can also start with no credentials to test what an unauthenticated device on the network can achieve.',
    },
    {
      question: 'Will you actually get domain admin?',
      answer:
        'In many environments, yes. That is precisely why the test is valuable. When I do, I prove it with minimal evidence, avoid changing production configuration and clean up any accounts or artefacts I create.',
    },
    {
      question: 'Can you test on-site?',
      answer:
        'Usually there is no need: a hardened test VM or a small shipped device gives me the same internal position. Where on-site work is genuinely needed, for example for segmented plant networks, it can be arranged on request.',
    },
    {
      question: 'Is this the same as a red team?',
      answer:
        'No. An internal pentest aims to find as many paths and weaknesses as possible in a set time, usually with IT aware. A red team engagement tests detection and response against a stealthy, objective-driven adversary over a longer period.',
    },
    {
      question: 'Do you crack our passwords?',
      answer:
        'With approval, I test password hashes offline to measure real-world strength. Results are summarised by policy and account type; full passwords are never written in the report.',
    },
    {
      question: 'How do we stop this happening?',
      answer:
        'The report prioritises fixes that break many paths at once, such as removing excessive admin rights, deploying LAPS, fixing certificate templates, enforcing SMB signing and segmenting user networks from servers and backups.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/network/external',
      '/cybersecurity/penetration-testing/network',
      '/cybersecurity/red-teaming',
      '/cybersecurity/vulnerability-assessment',
    ],
    posts: [posts.internalVsExternal, posts.pentestChatbot, posts.whatIsVapt],
  },

  cta: {
    title: 'Measure your time to domain admin before',
    highlight: 'attackers',
    suffix: ' do.',
    description:
      'Tell me about your sites and Active Directory. I return a rules-of-engagement draft and a fixed quote, usually within 24 hours.',
  },
}
