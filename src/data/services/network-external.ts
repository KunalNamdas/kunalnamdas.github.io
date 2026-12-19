import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const networkExternal: ServiceContent = {
  path: '/cybersecurity/penetration-testing/network/external',
  keyword: 'external network penetration testing',
  serviceType: 'External network penetration testing',
  category: 'Penetration testing',
  shortName: 'External network pentest',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
    { name: 'Network', path: '/cybersecurity/penetration-testing/network' },
    { name: 'External', path: '/cybersecurity/penetration-testing/network/external' },
  ],
  meta: {
    title: 'External Network Penetration Testing | Kunal Namdas',
    description:
      'External network penetration testing of your internet-facing perimeter: VPNs, firewalls, exposed services and forgotten assets, tested by hand. Get a quote.',
  },
  ctaLabel: 'Get your external pentest quote',
  contactService: 'Network pentest',

  hero: {
    eyebrow: 'External network penetration testing · perimeter',
    title: 'External network penetration testing for everything you expose to the internet',
    highlight: 'expose to the internet',
    intro:
      'Attackers scan the entire internet continuously, looking for the one VPN, firewall or forgotten server you missed. External network penetration testing gets there first. I discover what you really expose, including assets nobody remembers, test it by hand and show you exactly which doors are open, which are locked and which only look locked.',
    facts: [
      { label: 'Typical duration', value: '3–6 testing days' },
      { label: 'Starting point', value: 'The internet, no credentials' },
      { label: 'Focus', value: 'VPN · remote access · exposure' },
      { label: 'Delivery', value: 'Fully remote' },
    ],
    illustration: 'network-external',
    illustrationAlt:
      'External network penetration testing illustration: internet traffic reaching exposed services on a firewall, with RDP and VPN ports highlighted as risky',
  },

  overview: {
    title: 'What external network penetration testing covers',
    body: [
      'An external network penetration test looks at your organisation from the outside, the way every opportunistic and targeted attacker does. It covers the IP ranges, domains and cloud-hosted services that can be reached from the internet: VPN concentrators, firewalls, mail gateways, remote desktop services, web servers, file-transfer services, admin panels and anything else answering on a public address.',
      'The first finding is often the most valuable one: the inventory. Organisations routinely discover test servers, old marketing sites, vendor-managed appliances and cloud instances that nobody was tracking. I use DNS, certificate transparency logs, internet-wide scan data and your own records to build that inventory before I touch anything.',
      'Then I test what is exposed. Edge devices such as VPN gateways and firewalls are a persistent target because they sit on the internet by design and are often patched slowly. Remote access without strong multi-factor authentication invites password spraying with leaked credentials. Management interfaces that should be internal end up public after a migration or a quick fix during an outage.',
      'External testing is quick to arrange, fully remote and safe for production when done carefully. It is also one of the most common requirements in vendor questionnaires, cyber-insurance applications and audits.',
    ],
    glance: [
      { label: 'Best for', value: 'Every organisation with an internet presence' },
      { label: 'Inputs', value: 'IP ranges, domains and cloud accounts in scope' },
      { label: 'Discovery', value: 'DNS, certificate logs and internet-wide scan data' },
      { label: 'Effort driver', value: 'Number of live hosts and exposed services' },
      { label: 'Output', value: 'Exposure inventory, findings, retest letter' },
    ],
  },

  scenarios: [
    {
      title: 'VPN password spray',
      setup: 'SSL VPN exposed to the internet with username-based login.',
      steps: [
        'Build a user list from public sources',
        'Spray one common password per user, below the lockout limit',
        'One account logs in without MFA',
      ],
      impact: 'A remote foothold inside the network.',
      ids: ['T1110.003', 'T1133'],
    },
    {
      title: 'Forgotten test server',
      setup: 'A staging host still on a public IP from last year.',
      steps: [
        'Find it through certificate transparency logs',
        'It runs an unpatched admin panel',
        'Known exploit gives a shell on the host',
      ],
      impact: 'An asset nobody tracked becomes the way in.',
      ids: ['T1190'],
    },
    {
      title: 'Exposed remote desktop',
      setup: 'RDP open on a branch office firewall rule.',
      steps: [
        'Identify RDP on a non-standard port',
        'Credential stuffing with breached passwords',
        'Session on a server joined to the domain',
      ],
      impact: 'The classic ransomware entry point, still open.',
      ids: ['T1133', 'T1078'],
    },
  ],

  risks: {
    title: 'Your perimeter is being scanned right now',
    intro:
      'Internet-wide scanning takes minutes for an attacker. These are the external risks that most often turn into incidents.',
    items: [
      {
        title: 'Vulnerable edge devices',
        body: 'Critical flaws in VPN and firewall appliances are exploited within days of disclosure, often before patches are applied.',
      },
      {
        title: 'Exposed remote desktop',
        body: 'RDP and similar services on the internet attract constant password-guessing and are a classic ransomware entry point.',
      },
      {
        title: 'Weak remote-access authentication',
        body: 'VPN, webmail and SSO portals without phishing-resistant MFA fall to leaked or sprayed credentials.',
      },
      {
        title: 'Forgotten assets',
        body: 'Old servers, staging sites and vendor appliances outside patching and monitoring are easy, quiet targets.',
      },
      {
        title: 'Data exposure',
        body: 'Open directories, misconfigured file transfer and exposed databases leak data without any exploitation at all.',
      },
      {
        title: 'Email and domain abuse',
        body: 'Weak SPF, DKIM and DMARC let attackers spoof your domain to customers, partners and staff.',
      },
    ],
  },

  checklist: {
    title: 'What I test on your perimeter',
    intro:
      'Discovery first, then manual testing of every service I find. Nothing is reported without being verified.',
    groups: [
      {
        title: 'Asset discovery',
        items: [
          'Subdomain and host enumeration from DNS and certificate transparency',
          'Internet-wide scan data review for your ranges',
          'Cloud-hosted assets linked to your domains',
          'Third-party and vendor-managed exposure',
          'Comparison with your asset inventory',
        ],
      },
      {
        title: 'Remote access',
        items: [
          'VPN gateway versions and known exploitable vulnerabilities',
          'Authentication strength and MFA enforcement',
          'Password-spraying resistance (with approval)',
          'RDP, Citrix and virtual desktop exposure',
          'SSH configuration and key-based access',
        ],
      },
      {
        title: 'Edge & infrastructure',
        items: [
          'Firewall and router management interfaces',
          'Load balancer and reverse proxy configuration',
          'Exposed SNMP, NTP and legacy services',
          'TLS versions, ciphers and certificate issues',
          'IPv6 exposure that bypasses IPv4 rules',
        ],
      },
      {
        title: 'Services & applications',
        items: [
          'Web servers and default pages',
          'Exposed admin panels and dashboards',
          'File transfer (SFTP / FTP / MFT) services',
          'Databases and caches reachable from the internet',
          'Monitoring, CI and developer tools left public',
        ],
      },
      {
        title: 'Email & domain',
        items: [
          'SPF, DKIM and DMARC configuration',
          'Mail gateway open relay and user enumeration',
          'Domain takeover via dangling DNS records',
          'Webmail portal security',
          'Lookalike-domain risk overview',
        ],
      },
      {
        title: 'Exposure intelligence',
        items: [
          'Credentials for your domain in public breach data (summarised)',
          'Secrets in public code repositories',
          'Sensitive documents indexed by search engines',
          'Exposed cloud storage linked to your brand',
          'Employee information useful for phishing',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I test your perimeter',
    intro: 'Careful, low-impact and fully remote. Production stays up.',
    steps: [
      {
        title: 'Scope confirmation',
        body: 'I verify that every IP and domain in scope belongs to you or that you have the right to authorise testing, including cloud and hosting providers’ rules.',
      },
      {
        title: 'Passive reconnaissance',
        body: 'Discovery from DNS, certificates, search engines and scan data without sending a single packet to your systems.',
      },
      {
        title: 'Active discovery',
        body: 'Port and service scanning across the full range, tuned to avoid disrupting fragile devices.',
      },
      {
        title: 'Vulnerability analysis',
        body: 'Automated checks plus manual verification of versions, configurations and authentication on each service.',
      },
      {
        title: 'Controlled exploitation',
        body: 'Confirmed weaknesses are exploited only as far as needed to prove impact, with approval for anything sensitive.',
      },
      {
        title: 'Report and readout',
        body: 'An exposure inventory, verified findings and a short list of urgent actions.',
      },
      {
        title: 'Retest',
        body: 'I confirm closures and re-run discovery to catch new exposure introduced while fixing.',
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
        note: 'Technical security testing guidance.',
        href: 'https://csrc.nist.gov/pubs/sp/800/115/final',
      },
      {
        name: 'CISA Known Exploited Vulnerabilities',
        note: 'Used to prioritise edge-device findings.',
        href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
      },
      {
        name: 'CVSS v4.0',
        note: 'Severity scoring, adjusted with exposure and business impact.',
        href: 'https://www.first.org/cvss/v4-0/',
      },
    ],
  },

  tools: {
    intro: 'Discovery and verification tools, used with care for fragile edge devices.',
    items: [
      { name: 'Nmap / masscan', use: 'Port and service discovery at safe rates' },
      { name: 'Amass / subfinder', use: 'Subdomain and asset discovery' },
      { name: 'Nuclei', use: 'Template checks for known exposures' },
      { name: 'Nessus / OpenVAS', use: 'Vulnerability scanning for coverage' },
      { name: 'testssl.sh', use: 'TLS configuration analysis' },
      { name: 'Burp Suite Professional', use: 'Testing exposed web interfaces' },
      { name: 'Certificate transparency search', use: 'Finding forgotten hostnames' },
      { name: 'Custom scripts', use: 'Safe verification of specific vulnerabilities' },
    ],
  },

  deliverables: {
    title: 'An exposure map you can act on this week',
    intro:
      'External findings are often urgent. The report puts the actions that close real doors at the top.',
    items: [
      {
        title: 'Executive summary',
        body: 'What an attacker can see, what they could exploit today and what to fix first.',
      },
      {
        title: 'Exposure inventory',
        body: 'Every live host and service found, flagged where it was missing from your records.',
      },
      {
        title: 'Verified findings',
        body: 'Evidence, CVSS v4.0, exploitation status (for example on the CISA KEV list) and remediation.',
      },
      {
        title: 'Hardening recommendations',
        body: 'MFA, remote-access design, email authentication and attack-surface reduction.',
      },
      {
        title: 'Retest report and letter',
        body: 'Confirmation of closures for customers, insurers and auditors.',
      },
    ],
    mockup: {
      kind: 'scan',
      title: 'external exposure · triage',
      rows: [
        {
          asset: 'vpn.corp.example',
          issue: 'Gateway version with known exploited vulnerability',
          cvss: '9.3',
          verdict: 'Exploited',
        },
        {
          asset: '203.0.113.24',
          issue: 'RDP exposed to the internet, no NLA',
          cvss: '8.1',
          verdict: 'Confirmed',
        },
        {
          asset: 'old-crm.corp.example',
          issue: 'Unmaintained CRM with default admin page',
          cvss: '7.5',
          verdict: 'Confirmed',
        },
        {
          asset: 'mail.corp.example',
          issue: 'Reported "open relay"',
          cvss: '5.3',
          verdict: 'False positive',
        },
        { asset: 'corp.example', issue: 'DMARC policy set to none', cvss: '4.3', verdict: 'Confirmed' },
      ],
    },
    mockupCaption:
      'Example triage table from a fictional external test: every scanner result manually verified, false positives removed.',
  },

  timeline: {
    title: 'A typical external engagement',
    intro: 'For up to a few dozen live hosts. Large ranges take longer, mostly in discovery.',
    phases: [
      {
        when: 'Day 0',
        title: 'Scope and authorisation',
        body: 'Ranges, domains and provider permissions confirmed.',
      },
      {
        when: 'Days 1–2',
        title: 'Discovery',
        body: 'Passive and active discovery; exposure inventory built.',
      },
      { when: 'Days 3–5', title: 'Testing', body: 'Manual verification and controlled exploitation.' },
      { when: 'Day 6', title: 'Report', body: 'Report and readout, urgent items flagged immediately.' },
      { when: 'Within 30 days', title: 'Retest', body: 'Closures confirmed; discovery re-run.' },
    ],
  },

  engagement: {
    intro: 'Your perimeter changes whenever someone opens a port. Test often enough to keep up.',
    models: [
      {
        name: 'One-time external test',
        bestFor: 'Audits, insurance, customer reviews',
        body: 'A complete perimeter test with report and retest.',
      },
      {
        name: 'Twice-yearly testing',
        bestFor: 'Growing or changing estates',
        body: 'Full external tests every six months, with discovery comparisons between rounds.',
      },
      {
        name: 'External + internal bundle',
        bestFor: 'A complete network picture',
        body: 'Combine with an internal assumed-breach test for both perspectives in one engagement and one report.',
      },
    ],
  },

  compliance: {
    intro: 'External testing is among the most widely required security tests.',
    items: [
      {
        name: 'PCI DSS v4.0',
        how: 'External penetration testing under Requirement 11.4. Quarterly external scans must come from a PCI SSC Approved Scanning Vendor, which is a separate service.',
      },
      {
        name: 'ISO 27001:2022',
        how: 'Evidence for Annex A 8.8 and 8.20 on vulnerabilities and network security.',
      },
      { name: 'SOC 2', how: 'Supports vulnerability management criteria for internet-facing systems.' },
      {
        name: 'CERT-In directions',
        how: 'Supports vulnerability management of internet-facing infrastructure.',
      },
      {
        name: 'Cyber insurance',
        how: 'Insurers commonly ask about exposed RDP, VPN patching and MFA on remote access.',
      },
      {
        name: 'Customer questionnaires',
        how: 'A recent external test report answers one of the most frequent vendor-security questions.',
      },
    ],
  },

  caseStudy: cases.manufacturingAd,

  faqs: [
    {
      question: 'What does an external network penetration test include?',
      answer:
        'Discovery of everything you expose to the internet, testing of each service for vulnerabilities and weak authentication, controlled exploitation to prove impact, a report with an exposure inventory and a retest after fixes.',
    },
    {
      question: 'Do we need to tell our hosting or cloud provider?',
      answer:
        'Major cloud providers, including AWS, Azure and GCP, allow customers to test their own resources under published rules without prior approval for most services. Some hosting providers and managed services require notice; I check this with you during scoping.',
    },
    {
      question: 'Will the test take our website or VPN down?',
      answer:
        'I use safe scan rates and avoid denial-of-service techniques. Fragile devices are handled carefully, and anything with risk is agreed in advance. Production impact is very rare.',
    },
    {
      question: 'Do you test password spraying against our VPN?',
      answer:
        'Only with explicit approval and within your lockout policy. It is an important test because it mirrors one of the most common real-world attacks on remote access.',
    },
    {
      question: 'Are you a PCI Approved Scanning Vendor (ASV)?',
      answer:
        'No. PCI DSS quarterly external scans must be performed by an ASV. My external penetration test covers the separate Requirement 11.4 penetration testing, and I can coordinate with your ASV.',
    },
    {
      question: 'How often should we test our perimeter?',
      answer:
        'At least once a year and after significant changes. If your organisation changes its internet footprint often, twice a year is a sensible rhythm.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/network/internal',
      '/cybersecurity/penetration-testing/network',
      '/cybersecurity/vulnerability-assessment',
      '/cybersecurity/penetration-testing/cloud',
    ],
    posts: [posts.internalVsExternal, posts.whatIsVapt, posts.owaspLlm],
  },

  cta: {
    title: 'See your perimeter the way the',
    highlight: 'internet',
    suffix: ' does.',
    description:
      'Send me your domains and IP ranges. I return a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
