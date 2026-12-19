import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const network: ServiceContent = {
  path: '/cybersecurity/penetration-testing/network',
  keyword: 'network penetration testing',
  serviceType: 'Network penetration testing',
  category: 'Penetration testing',
  shortName: 'Network pentest',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
    { name: 'Network', path: '/cybersecurity/penetration-testing/network' },
  ],
  meta: {
    title: 'Network Penetration Testing Services | Kunal Namdas',
    description:
      'Network penetration testing for internal and external infrastructure: Active Directory, VPNs, firewalls, segmentation and OT boundaries. Get a fixed quote.',
  },
  ctaLabel: 'Get your network pentest quote',
  contactService: 'Network pentest',

  hero: {
    eyebrow: 'Network penetration testing',
    title: 'Network penetration testing, from the internet to the domain controller',
    highlight: 'to the domain controller',
    intro:
      'Network penetration testing answers two questions every board eventually asks: can an outsider get in, and if someone does, how far can they go? I test your internet-facing perimeter and your internal network, including Active Directory, segmentation, cloud links and operational technology boundaries, and show you the realistic paths an attacker would take.',
    facts: [
      { label: 'Typical duration', value: '3–15 testing days' },
      { label: 'Standards', value: 'PTES · NIST SP 800-115' },
      { label: 'Delivery', value: 'Remote; on-site on request' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'network',
    illustrationAlt:
      'Network penetration testing illustration: external and internal network zones with an attack path crossing from the perimeter to an internal host',
  },

  overview: {
    title: 'What network penetration testing includes',
    body: [
      'A network penetration test is a controlled attack on the infrastructure that connects your people, systems and data: firewalls, VPNs, servers, workstations, directory services, wireless and the links between offices, data centres and cloud. It goes beyond a vulnerability scan by exploiting what it finds and chaining weaknesses together, the way real intruders do.',
      'Most organisations need two perspectives. An external test starts from the internet with nothing but your public IP ranges and domains, and asks whether anything exposed can be used to get inside. An internal test starts from inside, as a compromised laptop, a malicious insider or a visitor on the office network, and asks how quickly that foothold becomes control of the business.',
      'The internal question is usually the more revealing one. In most environments I assess, the step from a single user account to domain administrator is measured in hours, not weeks, because of credential reuse, legacy protocols, over-privileged service accounts and networks with no internal segmentation. Knowing that path, and breaking it in several places, is one of the highest-value security investments a company can make.',
      'I deliver remotely through a hardened test machine or VPN, and on-site on request where physical presence genuinely helps. For manufacturing and plant networks, an internal test is often combined with a review of the boundary between IT and OT networks.',
    ],
    glance: [
      { label: 'Best for', value: 'Any organisation with offices, data centres or hybrid cloud' },
      { label: 'Perspectives', value: 'External (internet), internal (assumed breach), or both' },
      { label: 'Key targets', value: 'VPN, firewalls, Active Directory, file shares, OT links' },
      { label: 'Effort driver', value: 'IP ranges, sites, segments and AD forests' },
      { label: 'Output', value: 'Attack-path narrative, findings, retest letter' },
    ],
  },

  children: [
    {
      title: 'External network penetration testing',
      href: '/cybersecurity/penetration-testing/network/external',
      body: 'Your perimeter, tested from the internet: VPN gateways, firewalls, exposed services, mail and remote access.',
    },
    {
      title: 'Internal network penetration testing',
      href: '/cybersecurity/penetration-testing/network/internal',
      body: 'An assumed-breach test from inside: Active Directory attack paths, lateral movement and segmentation.',
    },
    {
      title: 'Cloud penetration testing',
      href: '/cybersecurity/penetration-testing/cloud',
      body: 'For infrastructure that lives in AWS, Azure or GCP rather than in your server room.',
    },
  ],

  extras: ['network-compare'],

  risks: {
    title: 'Ransomware still walks in through the network',
    intro:
      'The headlines say AI and zero-days. The incident reports still say exposed remote access, reused passwords and flat networks. These are the business risks a network pentest addresses.',
    items: [
      {
        title: 'Ransomware and extortion',
        body: 'Most ransomware operators need domain admin to deploy at scale. Every shortcut to it in your network shortens their job.',
      },
      {
        title: 'Exposed remote access',
        body: 'Unpatched VPN appliances and internet-facing RDP remain among the most common initial access points in incident reports.',
      },
      {
        title: 'Lateral movement',
        body: 'Without segmentation, one compromised laptop can reach finance systems, backups and production databases directly.',
      },
      {
        title: 'Plant and OT disruption',
        body: 'For manufacturers, a path from the office network to production systems can stop the factory, not just the email.',
      },
      {
        title: 'Backup compromise',
        body: 'Attackers target backup consoles and storage first, so recovery fails when it is needed most.',
      },
      {
        title: 'Insurance and audit pressure',
        body: 'Cyber insurers, CERT-In expectations and frameworks such as ISO 27001 increasingly expect regular, independent network testing.',
      },
    ],
  },

  checklist: {
    title: 'What I test across your network',
    intro:
      'Scope is tailored to your environment. These are the areas covered across external and internal network penetration testing.',
    groups: [
      {
        title: 'Perimeter & exposure',
        items: [
          'Discovery of internet-facing hosts, services and forgotten assets',
          'VPN and remote-access gateway configuration and known vulnerabilities',
          'Firewall rule effectiveness and egress filtering',
          'Exposed management interfaces (RDP, SSH, SNMP, web consoles)',
          'Mail, DNS and TLS configuration',
        ],
      },
      {
        title: 'Active Directory',
        items: [
          'Kerberoasting and AS-REP roasting',
          'Delegation abuse (unconstrained, constrained, RBCD)',
          'ACL and GPO misconfigurations',
          'AD Certificate Services (ESC) attack paths',
          'Privileged group membership and tiering',
        ],
      },
      {
        title: 'Credentials',
        items: [
          'Password policy and spraying resistance',
          'Credential reuse across systems and local admin accounts (LAPS)',
          'Cleartext credentials in shares, scripts and GPP',
          'NTLM relay and poisoning (LLMNR, NBT-NS, mDNS)',
          'Credential exposure in memory on reachable hosts',
        ],
      },
      {
        title: 'Segmentation & lateral movement',
        items: [
          'VLAN and firewall segmentation between user, server and sensitive zones',
          'Access from user networks to databases, backups and management',
          'IT/OT and DMZ boundary controls',
          'Remote management tools and jump-host exposure',
          'Cloud and site-to-site VPN trust relationships',
        ],
      },
      {
        title: 'Hosts & services',
        items: [
          'Missing patches with practical exploitability',
          'SMB signing, legacy protocols and weak ciphers',
          'Database and middleware default credentials',
          'Hypervisor, storage and backup console exposure',
          'Printer, camera and IoT device weaknesses',
        ],
      },
      {
        title: 'Wireless (optional)',
        items: [
          'WPA2/WPA3-Enterprise configuration and certificate validation',
          'Guest network isolation from corporate',
          'Rogue access point and evil-twin resistance',
          'Pre-shared key strength on legacy networks',
          'Wireless-to-wired segmentation',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I run a network penetration test',
    intro:
      'My approach follows PTES and NIST SP 800-115, with clear rules of engagement agreed before any traffic is sent.',
    steps: [
      {
        title: 'Rules of engagement',
        body: 'Scope, IP ranges, exclusions, testing windows, emergency contacts and stop conditions agreed and signed in advance.',
      },
      {
        title: 'Discovery and enumeration',
        body: 'Hosts, services, users and trust relationships are mapped, quietly at first, to build an accurate picture of the environment.',
      },
      {
        title: 'Vulnerability analysis',
        body: 'Scanning and manual review identify weaknesses, and each is assessed for real exploitability in your context.',
      },
      {
        title: 'Exploitation',
        body: 'Selected weaknesses are exploited carefully to prove impact, avoiding anything that could disrupt services.',
      },
      {
        title: 'Privilege escalation and lateral movement',
        body: 'I follow the most realistic paths towards agreed objectives such as domain admin, finance systems or OT networks.',
      },
      {
        title: 'Attack-path documentation',
        body: 'Each successful chain is documented step by step, with the points where a control would have stopped me.',
      },
      {
        title: 'Report, readout and retest',
        body: 'Findings, attack narrative and prioritised fixes, then a retest to confirm the paths are closed.',
      },
    ],
    standards: [
      {
        name: 'PTES',
        note: 'Penetration Testing Execution Standard phases.',
        href: 'http://www.pentest-standard.org/',
      },
      {
        name: 'NIST SP 800-115',
        note: 'Technical guide to information security testing.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
      {
        name: 'MITRE ATT&CK',
        note: 'Used to describe techniques in attack paths.',
        href: 'https://attack.mitre.org/',
      },
      {
        name: 'CIS Benchmarks',
        note: 'Reference for hardening recommendations.',
        href: 'https://www.cisecurity.org/cis-benchmarks',
      },
    ],
  },

  tools: {
    intro:
      'Network testing uses a mature open-source and commercial toolkit. What matters is judgement about what is safe to run in your environment.',
    items: [
      { name: 'Nmap', use: 'Host and service discovery' },
      { name: 'Nessus / OpenVAS', use: 'Vulnerability scanning for coverage' },
      { name: 'BloodHound', use: 'Active Directory attack-path mapping' },
      { name: 'NetExec', use: 'Credential and SMB/LDAP/WinRM testing at scale' },
      { name: 'Impacket', use: 'Protocol-level AD and Windows testing' },
      { name: 'Responder', use: 'Name-resolution poisoning checks (with approval)' },
      { name: 'Certipy', use: 'AD Certificate Services assessment' },
      { name: 'Metasploit', use: 'Controlled exploitation of confirmed issues' },
    ],
    note: 'I do not run denial-of-service tests, and potentially disruptive techniques are agreed in advance and run inside approved windows.',
  },

  deliverables: {
    title: 'An attack story your board and your admins both understand',
    intro:
      'Network reports can drown teams in scanner output. Mine lead with the attack paths that matter, then the supporting detail.',
    items: [
      {
        title: 'Executive summary',
        body: 'How far an attacker got, how quickly and what would have stopped them, on two pages.',
      },
      {
        title: 'Attack-path narrative',
        body: 'Each chain from foothold to objective, step by step, mapped to MITRE ATT&CK techniques.',
      },
      {
        title: 'Detailed findings',
        body: 'Affected hosts, evidence, CVSS v4.0, business impact and specific remediation.',
      },
      {
        title: 'Prioritised fix plan',
        body: 'Quick wins that break multiple paths first, then structural fixes such as tiering and segmentation.',
      },
      {
        title: 'Retest report and letter',
        body: 'Confirmation that fixes closed the paths, for auditors, insurers and customers.',
      },
    ],
    mockup: {
      kind: 'chain',
      title: 'attack path · internal assessment',
      steps: [
        {
          time: '09:40',
          tactic: 'Initial access',
          action: 'Valid user credentials from password spraying',
          detected: false,
        },
        {
          time: '10:15',
          tactic: 'Credential access',
          action: 'Kerberoasted service account, offline crack',
          detected: false,
        },
        {
          time: '11:30',
          tactic: 'Lateral movement',
          action: 'Service account is local admin on 42 servers',
          detected: false,
        },
        {
          time: '13:05',
          tactic: 'Privilege escalation',
          action: 'Domain admin session found on a file server',
          detected: true,
        },
        {
          time: '13:20',
          tactic: 'Objective',
          action: 'Read access to backup console and finance share',
          detected: false,
        },
      ],
    },
    mockupCaption:
      'Example attack-path timeline from a fictional internal network test, showing which steps the client’s monitoring detected.',
  },

  timeline: {
    title: 'A typical combined network engagement',
    intro:
      'For one main site with a modest perimeter and a single Active Directory forest. Multi-site and OT scopes take longer.',
    phases: [
      {
        when: 'Week 0',
        title: 'Rules of engagement',
        body: 'Scope, ranges, windows, contacts and test access agreed and signed.',
      },
      {
        when: 'Week 1',
        title: 'External testing',
        body: 'Perimeter discovery, exposure analysis and exploitation of internet-facing services.',
      },
      {
        when: 'Week 2',
        title: 'Internal testing',
        body: 'Assumed-breach testing from a provided device or on-site, with AD and segmentation focus.',
      },
      {
        when: 'Week 3',
        title: 'Report and readout',
        body: 'Attack paths and fix plan presented to IT and leadership.',
      },
      {
        when: 'Within 90 days',
        title: 'Retest',
        body: 'Key paths and findings verified as closed; updated report and letter.',
      },
    ],
  },

  engagement: {
    intro: 'Networks drift as people join, systems change and exceptions pile up. Test on a rhythm.',
    models: [
      {
        name: 'Annual network pentest',
        bestFor: 'Most organisations',
        body: 'A yearly external and internal test with report and retest, aligned to your audit or insurance renewal.',
      },
      {
        name: 'External twice a year',
        bestFor: 'Organisations with changing perimeters',
        body: 'External testing every six months with an annual internal test, so new exposure is caught quickly.',
      },
      {
        name: 'Programme with OT focus',
        bestFor: 'Manufacturers and critical operations',
        body: 'Annual IT testing plus a phased review of IT/OT boundaries and plant networks, planned around production schedules.',
      },
    ],
  },

  compliance: {
    intro: 'Network testing is a standard requirement or strong expectation in most security frameworks.',
    items: [
      {
        name: 'ISO 27001:2022',
        how: 'Evidence for Annex A 8.8 (technical vulnerabilities), 8.20 (network security) and 8.22 (segregation of networks).',
      },
      {
        name: 'PCI DSS v4.0',
        how: 'Internal and external penetration testing and segmentation testing under Requirement 11.4.',
      },
      {
        name: 'CERT-In directions',
        how: 'Supports vulnerability management and incident-readiness expectations. If an empanelled auditor is required, I flag it at scoping.',
      },
      { name: 'RBI & SEBI CSCRF', how: 'Infrastructure VAPT expectations for regulated entities.' },
      {
        name: 'NIST CSF 2.0',
        how: 'Informs the Identify (risk assessment) and Protect functions with tested evidence.',
      },
      { name: 'SOC 2', how: 'Supports vulnerability management criteria for in-scope infrastructure.' },
    ],
  },

  caseStudy: cases.manufacturingAd,

  faqs: [
    {
      question: 'What is the difference between internal and external network penetration testing?',
      answer:
        'External testing starts from the internet and asks whether an outsider can get in through your public-facing systems. Internal testing starts from inside your network and asks how far an attacker could go after a foothold, for example a phished laptop. Most organisations need both.',
    },
    {
      question: 'Do you need to come on-site?',
      answer:
        'Not usually. Internal tests can run through a hardened virtual machine or small device I ship, connected to your network. Where OT or physical segmentation is involved, on-site testing can be arranged.',
    },
    {
      question: 'Will the test disrupt our network?',
      answer:
        'I avoid disruptive techniques and never run denial-of-service tests. Anything with any risk is agreed in advance and run in an approved window, and I have a stop procedure if anything unexpected happens.',
    },
    {
      question: 'Do you test Active Directory?',
      answer:
        'Yes. Active Directory is central to almost every internal test. I map attack paths with tools such as BloodHound and test common weaknesses such as Kerberoasting, delegation abuse and certificate services misconfigurations.',
    },
    {
      question: 'Can you test our OT or plant network?',
      answer:
        'I focus on the IT/OT boundary and passive assessment of OT segments. Active testing of controllers and safety systems is only done with explicit approval, in maintenance windows, and in close coordination with your operations team.',
    },
    {
      question: 'How often should we run a network pentest?',
      answer:
        'At least annually and after significant changes such as new sites, major infrastructure changes or mergers. External testing more often makes sense if your perimeter changes frequently.',
    },
    {
      question: 'Is a vulnerability scan enough for our audit?',
      answer:
        'Some frameworks ask for both scans and penetration tests, and they are not interchangeable. A scan lists potential issues; a pentest proves which ones can be exploited and how they chain together. I can provide both.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/network/internal',
      '/cybersecurity/penetration-testing/network/external',
      '/cybersecurity/vulnerability-assessment',
      '/cybersecurity/red-teaming',
    ],
    posts: [posts.internalVsExternal, posts.whatIsVapt, posts.pentestChatbot],
  },

  cta: {
    title: 'Find the shortest path to your domain admin before',
    highlight: 'ransomware',
    suffix: ' does.',
    description:
      'Share your sites, IP ranges and what worries you most. I return a rules-of-engagement draft and a fixed quote, usually within 24 hours.',
  },
}
