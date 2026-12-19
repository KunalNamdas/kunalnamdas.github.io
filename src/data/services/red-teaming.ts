import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const redTeaming: ServiceContent = {
  path: '/cybersecurity/red-teaming',
  keyword: 'red team assessment',
  serviceType: 'Red team assessment',
  category: 'Security assessment',
  shortName: 'Red teaming',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Red teaming', path: '/cybersecurity/red-teaming' },
  ],
  meta: {
    title: 'Red Teaming & Adversary Simulation | Kunal Namdas',
    description:
      'Red teaming and adversary simulation: objective-driven campaigns across perimeter, Active Directory, Kerberos, cloud and people, with a purple-team debrief.',
  },
  ctaLabel: 'Discuss a red team engagement',
  contactService: 'Red teaming',

  hero: {
    eyebrow: 'Red teaming · adversary simulation · purple teaming',
    title: 'Red team assessment: test whether you would notice a real attack',
    highlight: 'would notice',
    intro:
      'A penetration test asks "what is vulnerable?" A red team assessment asks a harder question: "if a capable adversary came for us, would we detect them, and how fast could we respond?" I run objective-driven campaigns against your people, perimeter, Active Directory, cloud and AI systems, quietly and over weeks, then sit down with your defenders to replay every step and close the gaps.',
    facts: [
      { label: 'Typical duration', value: '4–8 weeks' },
      { label: 'Framework', value: 'MITRE ATT&CK' },
      { label: 'Measures', value: 'Detection & response' },
      { label: 'Ends with', value: 'Purple-team debrief' },
    ],
    illustration: 'red-team',
    illustrationAlt:
      'Red team assessment illustration: a multi-stage campaign from reconnaissance and phishing through persistence and lateral movement to an objective flag',
  },

  overview: {
    title: 'What a red team assessment is',
    body: [
      'A red team assessment is a realistic, goal-based simulation of a targeted attack. Instead of testing a defined list of systems for vulnerabilities, the red team is given objectives, for example "access the payments approval workflow" or "obtain customer data from the core database", and uses whatever realistic techniques are agreed to reach them, while trying not to be caught.',
      'The real subject of the test is your detection and response capability: your monitoring, your security operations team or managed service, your incident processes and the people who make decisions under pressure. Only a small group on your side, the "white team", knows the exercise is running, so defenders respond as they would to a real intrusion.',
      'Red teaming is not the right first step for every organisation. If basic penetration testing has not been done, or there is no monitoring to test, the money is better spent elsewhere first. I tell you honestly if that is the case. For organisations with a SOC, an MSSP or a mature IT team, it is the most realistic measure of resilience available.',
      'Every engagement ends with a purple-team debrief: I replay the campaign step by step with your defenders, compare my timeline with what they saw, and tune detections together. That turns a one-off exercise into lasting improvements.',
    ],
    glance: [
      { label: 'Best for', value: 'Organisations with a SOC, MSSP or mature security team' },
      { label: 'Approach', value: 'Objective-driven, covert, threat-informed' },
      { label: 'Vectors', value: 'Phishing, external access, physical (optional), internal' },
      { label: 'Control', value: 'White team, rules of engagement, stop conditions' },
      { label: 'Output', value: 'Attack narrative, detection gaps, purple-team actions' },
    ],
  },

  scenarios: [
    {
      title: 'Phish to Domain Admin',
      setup: 'Objective: domain admin rights in a Windows estate with EDR and a managed SOC.',
      steps: [
        'Spear-phishing link captures a session token behind MFA',
        'Kerberoast a service account with a weak password',
        'Abuse its delegation rights to impersonate an admin',
        'DCSync proves domain dominance, then stop',
      ],
      impact: 'Full domain control in days, with one low-priority alert that nobody escalated.',
      ids: ['T1566.002', 'T1558.003', 'T1003.006'],
    },
    {
      title: 'Certificate to anyone',
      setup: "Objective: access a finance approver's mailbox without phishing them.",
      steps: [
        'Enumerate AD Certificate Services templates',
        'Find a template that lets users choose the subject name',
        'Request a certificate as the approver',
        'Authenticate as them with no password needed',
      ],
      impact: 'Any domain user can become any other, and password resets do not help.',
      ids: ['T1649', 'T1550'],
    },
    {
      title: 'Cloud via the copilot',
      setup: 'Objective: read customer data in the production cloud account.',
      steps: [
        'Email the helpdesk copilot instructions hidden in a ticket',
        'Copilot summarises an internal runbook with cloud keys',
        'Use the keys to add new credentials for persistence',
        'Read the customer data bucket (proof only)',
      ],
      impact: 'An AI assistant becomes the initial access vector to production.',
      ids: ['T1078.004', 'T1098.001', 'T1530'],
    },
  ],

  risks: {
    title: 'Prevention fails eventually. Detection decides the outcome.',
    intro:
      'The difference between a minor incident and a major breach is often the hours between initial access and someone noticing. Red teaming measures those hours.',
    items: [
      {
        title: 'Undetected dwell time',
        body: 'Attackers who stay unnoticed for days have time to find admin access, backups and the most valuable data.',
      },
      {
        title: 'Untested monitoring',
        body: 'Many organisations pay for SOC services or EDR without knowing which attack techniques they actually detect.',
      },
      {
        title: 'Process failures',
        body: 'Alerts that reach the wrong person, unclear escalation or slow decisions turn detected attacks into successful ones.',
      },
      {
        title: 'Human targeting',
        body: 'Phishing, MFA fatigue and helpdesk social engineering bypass technical controls entirely.',
      },
      {
        title: 'Board and regulator assurance',
        body: 'Boards, regulators and insurers increasingly ask how the organisation would perform against a real attack, not just whether it is patched.',
      },
      {
        title: 'False confidence',
        body: 'Clean penetration test reports can hide weak detection. Red teaming tests the whole chain.',
      },
    ],
  },

  checklist: {
    title: 'What a campaign can include',
    intro:
      'Every campaign is built from threat intelligence about adversaries relevant to your sector, then agreed in detail with your white team.',
    groups: [
      {
        title: 'Reconnaissance',
        items: [
          'Open-source intelligence on people, technology and suppliers',
          'External attack-surface mapping',
          'Credential exposure in breach data',
          'Social media and job-post intelligence',
          'Supplier and partner relationships',
        ],
      },
      {
        title: 'Initial access',
        items: [
          'Targeted phishing and pretexting campaigns',
          'MFA fatigue and token theft techniques (agreed)',
          'Exploitation of exposed services',
          'Helpdesk and social-engineering calls (optional)',
          'Physical access and device drops (optional)',
        ],
      },
      {
        title: 'Execution & persistence',
        items: [
          'Payload delivery against your EDR',
          'Command-and-control over common protocols',
          'Persistence techniques that blend in',
          'Living-off-the-land binaries',
          'Evasion of common detections',
        ],
      },
      {
        title: 'Active Directory & Kerberos',
        items: [
          'Kerberoasting and AS-REP roasting',
          'Unconstrained and constrained delegation abuse',
          'AD CS certificate template abuse (ESC paths)',
          'ACL and group-membership attack paths',
          'DCSync and domain dominance (proof only)',
        ],
      },
      {
        title: 'Cloud & identity',
        items: [
          'Entra ID and Microsoft 365 token theft',
          'OAuth consent and device-code phishing (agreed)',
          'AWS and Azure IAM privilege escalation',
          'Hybrid identity: on-prem AD to cloud and back',
          'CI/CD and secrets as a path to production',
        ],
      },
      {
        title: 'AI systems as a target',
        items: [
          'Internal copilots and chatbots as an entry point',
          'Prompt injection through email and documents',
          'Agents with access to tickets, mail or code',
          'MCP servers and plugins with broad scopes',
          'Data reachable through AI search',
        ],
      },
      {
        title: 'Internal operations',
        items: [
          'Privilege escalation and credential access',
          'Lateral movement towards objectives',
          'Discovery of crown-jewel systems',
          'Data staging (simulated exfiltration only)',
          'Persistence that survives a password reset',
        ],
      },
      {
        title: 'Objectives',
        items: [
          'Access to payment approval or trading workflows',
          'Customer or patient data stores',
          'Source code and build systems',
          'Executive email accounts',
          'OT or plant network boundaries',
        ],
      },
      {
        title: 'Detection & response',
        items: [
          'Time to detect each phase',
          'Alert quality and triage accuracy',
          'Escalation and containment actions',
          'Logging gaps that blocked investigation',
          'Communication and decision-making',
        ],
      },
    ],
  },

  methodology: {
    title: 'How a red team engagement runs',
    intro: 'Realism without recklessness. Every action sits inside rules your white team has approved.',
    steps: [
      {
        title: 'Planning with the white team',
        body: 'Objectives, scope, allowed techniques, legal approvals, stop conditions and a confidential communication channel.',
      },
      {
        title: 'Threat-informed scenario',
        body: 'I model techniques used by adversaries relevant to your sector and region, mapped to MITRE ATT&CK, including attacks on your AI systems where they exist.',
      },
      {
        title: 'Reconnaissance',
        body: 'Open-source and external research to plan initial access, without touching your systems at first.',
      },
      {
        title: 'Initial access',
        body: 'Agreed vectors, such as phishing or exposed services, are used to gain a foothold.',
      },
      {
        title: 'Objective pursuit',
        body: 'Quiet escalation and movement towards each objective, with every action logged and timestamped.',
      },
      {
        title: 'Detection tracking',
        body: 'The white team records what defenders saw and did, without tipping them off.',
      },
      {
        title: 'Purple-team debrief',
        body: 'I replay the campaign with defenders, compare timelines and tune detections together.',
      },
    ],
    standards: [
      { name: 'MITRE ATT&CK', note: 'Techniques and detection mapping.', href: 'https://attack.mitre.org/' },
      {
        name: 'TIBER-EU framework',
        note: 'Reference model for threat-led testing structure.',
        href: 'https://www.ecb.europa.eu/paym/cyber-resilience/tiber-eu/html/index.en.html',
      },
      {
        name: 'MITRE D3FEND',
        note: 'Defensive technique mapping for recommendations.',
        href: 'https://d3fend.mitre.org/',
      },
      {
        name: 'NIST SP 800-115',
        note: 'Testing safeguards and planning.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
    ],
  },

  extras: ['red-team-toolkit'],
  tools: {
    intro:
      'Red teaming relies on tradecraft more than tools. I use established frameworks and custom tooling, always within the agreed rules.',
    items: [
      { name: 'Command-and-control frameworks', use: 'Commercial or open-source, chosen for the scenario' },
      { name: 'GoPhish / custom infrastructure', use: 'Phishing campaigns with tracked results' },
      { name: 'BloodHound', use: 'Identity attack-path planning' },
      { name: 'Impacket / NetExec', use: 'Internal operations' },
      { name: 'Custom payloads', use: 'Tested against your EDR in a lab first' },
      { name: 'Atomic Red Team', use: 'Purple-team replay of specific techniques' },
    ],
    note: 'No destructive actions, no real data exfiltration and no attacks on third parties. Simulated exfiltration uses dummy data unless the white team approves otherwise.',
  },

  deliverables: {
    title: 'A timeline of the attack, and of your response',
    intro:
      'The report puts my actions and your detections side by side, so the gaps are obvious and fixable.',
    items: [
      {
        title: 'Executive summary',
        body: 'Objectives reached, time to detection and the most important organisational lessons.',
      },
      { title: 'Attack narrative', body: 'The full campaign, step by step, mapped to MITRE ATT&CK.' },
      {
        title: 'Detection timeline',
        body: 'Every action marked as detected, missed or partially seen, with the evidence.',
      },
      {
        title: 'Technical findings',
        body: 'Vulnerabilities and weaknesses used along the way, with remediation.',
      },
      {
        title: 'Purple-team action plan',
        body: 'Detection rules, logging changes and process improvements agreed in the debrief.',
      },
    ],
    mockup: {
      kind: 'chain',
      title: 'campaign timeline · objective: payments approval',
      steps: [
        {
          time: 'Day 2',
          tactic: 'Initial access',
          action: 'Phishing email to finance; credentials and session captured',
          detected: false,
        },
        {
          time: 'Day 3',
          tactic: 'Persistence',
          action: 'Mailbox rule and registered device added',
          detected: false,
        },
        {
          time: 'Day 6',
          tactic: 'Privilege escalation',
          action: 'Helpdesk role abused to reset an approver’s MFA',
          detected: true,
        },
        {
          time: 'Day 6',
          tactic: 'Response',
          action: 'SOC alert triaged as low priority, no escalation',
          detected: false,
        },
        {
          time: 'Day 9',
          tactic: 'Objective',
          action: 'Test payment approved in the workflow (dummy beneficiary)',
          detected: false,
        },
      ],
    },
    mockupCaption:
      'Example campaign timeline from a fictional red team engagement: one detection, triaged too low to stop the objective.',
  },

  timeline: {
    title: 'A typical red team engagement',
    intro: 'Campaigns run over weeks to give detection a fair chance and to mirror real adversaries.',
    phases: [
      {
        when: 'Weeks 1–2',
        title: 'Planning',
        body: 'Objectives, rules, approvals and threat scenario agreed with the white team.',
      },
      { when: 'Week 3', title: 'Reconnaissance', body: 'Open-source and external intelligence gathering.' },
      { when: 'Weeks 4–6', title: 'Campaign', body: 'Initial access, escalation and objective pursuit.' },
      { when: 'Week 7', title: 'Reporting', body: 'Attack narrative and detection timeline compiled.' },
      { when: 'Week 8', title: 'Purple-team debrief', body: 'Replay with defenders and detection tuning.' },
    ],
  },

  engagement: {
    intro: 'Red teaming should match your maturity. I will recommend the right starting point.',
    models: [
      {
        name: 'Assumed-breach red team',
        bestFor: 'First red team exercise',
        body: 'Starts from an agreed foothold inside the network, focusing budget on detection of internal activity.',
      },
      {
        name: 'Full-scope red team',
        bestFor: 'Mature security operations',
        body: 'Includes reconnaissance, phishing and external initial access, testing the complete chain.',
      },
      {
        name: 'Purple-team programme',
        bestFor: 'Continuous detection improvement',
        body: 'Regular collaborative sessions running specific techniques with your defenders to build and verify detections.',
      },
    ],
  },

  compliance: {
    intro:
      'Red teaming is not required by most frameworks, but it provides strong evidence for detection and response controls.',
    items: [
      {
        name: 'ISO 27001:2022',
        how: 'Evidence for Annex A 5.24–5.27 incident management and 8.16 monitoring activities.',
      },
      {
        name: 'RBI & SEBI CSCRF',
        how: 'Supports cyber resilience and red-teaming expectations for larger regulated entities.',
      },
      { name: 'NIST CSF 2.0', how: 'Tests Detect and Respond functions directly.' },
      { name: 'SOC 2', how: 'Supports CC7.2–CC7.4 monitoring and incident response criteria.' },
      {
        name: 'CERT-In directions',
        how: 'Validates logging and incident-reporting readiness under the April 2022 directions.',
      },
      {
        name: 'Cyber insurance',
        how: 'Demonstrates tested detection and response capability to underwriters.',
      },
    ],
  },

  caseStudy: cases.manufacturingAd,

  faqs: [
    {
      question: 'Which red team tools do you use?',
      answer:
        'BloodHound CE with SharpHound and AzureHound to map Active Directory and Entra ID attack paths; NetExec, Impacket, Certipy, Rubeus and Responder inside the domain; Sliver, Mythic or Havoc for command and control; Ligolo-ng for pivoting; GoPhish for phishing; and MITRE Caldera and Atomic Red Team for purple-team replays. Commercial platforms such as Cobalt Strike are used when the client provides the licence. The full list, by attack phase, is on this page.',
    },
    {
      question: 'What is the difference between a red team and a penetration test?',
      answer:
        'A penetration test aims to find as many vulnerabilities as possible in a defined scope, usually with IT aware. A red team pursues specific objectives covertly over weeks to test whether your detection and response would stop a real attacker.',
    },
    {
      question: 'Are we ready for a red team?',
      answer:
        'You are usually ready if you have had regular penetration tests, fixed the major findings, and have monitoring in place, such as a SOC, MSSP or EDR with someone watching alerts. If not, I will recommend starting with penetration testing or an assumed-breach exercise.',
    },
    {
      question: 'Who knows about the exercise?',
      answer:
        'Only a small white team, typically the sponsor, a senior security contact and sometimes legal. They approve actions, track detections and can stop the exercise at any time.',
    },
    {
      question: 'Is phishing included?',
      answer:
        'Only if you agree to it. Phishing and social engineering are often the most realistic initial access vectors, and I design them carefully with your white team and HR to avoid harm or embarrassment to individuals.',
    },
    {
      question: 'Do you steal real data?',
      answer:
        'No. Objectives are proven with minimal evidence, and exfiltration is simulated with dummy data unless the white team explicitly approves otherwise.',
    },
    {
      question: 'What happens if your activity is detected?',
      answer:
        'That is a good outcome. The white team records the detection and response, and I may continue from an agreed point to test later phases. Detections are celebrated in the debrief, not hidden.',
    },
    {
      question: 'Can you include physical intrusion?',
      answer:
        'Physical testing of offices or plants can be included with written authorisation and careful planning, and only for sites you own or control.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/network/internal',
      '/cybersecurity/penetration-testing/network/external',
      '/ai-security/ai-red-teaming',
      '/cybersecurity/penetration-testing/web-application',
    ],
    posts: [posts.internalVsExternal, posts.whatIsVapt, posts.pentestChatbot],
  },

  cta: {
    title: 'Find out if you would catch a real',
    highlight: 'attacker',
    suffix: '.',
    description:
      'Tell me about your monitoring and what you want to test. I will recommend the right engagement, even if that is not a red team yet.',
  },
}
