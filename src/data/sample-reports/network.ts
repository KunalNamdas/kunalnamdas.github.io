import type { Finding, SampleReport } from '@/data/sample-report'
import { attack, commonRules, cwe, distribution, nist115, ptes, rating, versions } from './shared'

/** SAMPLE: "Brightwater Manufacturing — FICTIONAL", external + internal network test. */
export const report: SampleReport = {
  client: 'Brightwater Manufacturing — FICTIONAL',
  clientShort: 'Brightwater Manufacturing',
  title: 'External & Internal Network Penetration Test',
  reportId: 'KN-SAMPLE-2026-023',
  classification: 'SAMPLE — fictional company, for demonstration only',
  testWindow: '3–14 August 2026',
  reportDate: '19 August 2026',
  retestDate: '16 September 2026',
  versions: versions('18 Aug 2026', '19 Aug 2026', '16 Sep 2026'),
  distribution: distribution('Brightwater Manufacturing', [
    { role: 'IT Infrastructure Manager, Brightwater Manufacturing', copy: 'Full report' },
    { role: 'Plant Operations Head, Brightwater Manufacturing', copy: 'Executive summary + retest letter' },
  ]),
  overallBefore: 'Critical',
  overallAfter: 'Low',
  summary: [
    'Brightwater Manufacturing asked Kunal Namdas to test its internet-facing perimeter and its corporate network from the inside, as an attacker with a foothold on one office laptop would. Over ten testing days I identified 5 findings: 2 critical, 1 high, 1 medium and 1 low.',
    'From the outside, an unpatched VPN appliance gave remote code execution. From the inside, LLMNR poisoning and a vulnerable certificate template took a standard user to Domain Admin in under three hours, and a flat network meant the plant’s operator workstations were reachable from the office VLAN.',
    'Brightwater patched the VPN within 48 hours and fixed every critical and high finding within 30 days. My retest on 16 September 2026 verified 4 findings as fixed; network segmentation of the plant is in progress.',
  ],
  keyRecommendations: [
    'Patch internet-facing appliances within 72 hours of a critical advisory, and monitor them.',
    'Disable LLMNR and NBT-NS; require SMB signing everywhere.',
    'Fix vulnerable AD CS templates and review them quarterly.',
    'Separate the plant (OT) network from the office network with a firewall and jump host.',
  ],
  scope: {
    inScope: [
      { asset: '203.0.113.0/27', type: 'External perimeter: VPN, mail, web, remote access (32 addresses)' },
      { asset: 'corp.brightwater.example', type: 'Active Directory domain (1 forest, 2,300 users)' },
      { asset: '10.10.0.0/16', type: 'Office and server VLANs (internal test from a provided laptop)' },
      { asset: '10.40.0.0/24', type: 'Plant network: discovery only, no interaction with controllers' },
    ],
    outOfScope: [
      'PLCs and safety systems (no packets sent)',
      'Denial-of-service',
      'Phishing and physical access',
    ],
    roles: ['Internet attacker', 'Standard domain user (provided laptop)'],
    rules: [
      'Plant network limited to passive discovery and port scans approved by the plant head.',
      'No account lockouts: password spraying capped at one attempt per account per hour.',
      ...commonRules,
    ],
  },
  methodology: [
    ptes,
    nist115,
    {
      name: 'MITRE ATT&CK (Enterprise)',
      use: 'Every internal step mapped to a technique so the blue team can build detections.',
      href: 'https://attack.mitre.org/',
    },
    {
      name: 'CIS Critical Security Controls v8',
      use: 'Recommendations aligned to controls the IT team already tracks.',
      href: 'https://www.cisecurity.org/controls/v8',
    },
  ],
  phases: [
    {
      name: 'External recon',
      days: 'Days 1–2',
      body: 'Asset discovery, service fingerprinting, vulnerability validation on the perimeter.',
    },
    {
      name: 'External exploitation',
      days: 'Day 3',
      body: 'Proof of exploitability for confirmed issues, with approval before each step.',
    },
    {
      name: 'Internal recon',
      days: 'Days 4–5',
      body: 'AD enumeration, BloodHound attack paths, network mapping.',
    },
    {
      name: 'Privilege escalation',
      days: 'Days 6–8',
      body: 'Credential attacks, AD CS, lateral movement to Domain Admin.',
    },
    {
      name: 'Reporting',
      days: 'Days 9–10',
      body: 'Attack-path narrative, QA, readout with IT and plant teams.',
    },
  ],
  rating,
  roadmap: [
    {
      when: '0–2 days',
      title: 'Close the door',
      items: [
        'F-01 Patch the VPN appliance and reset its credentials',
        'Hunt for signs of earlier compromise',
      ],
    },
    {
      when: '3–30 days',
      title: 'Break the path to Domain Admin',
      items: ['F-02 Fix the ESC1 certificate template', 'F-03 Disable LLMNR/NBT-NS, enforce SMB signing'],
    },
    {
      when: '31–90 days',
      title: 'Contain the plant',
      items: ['F-04 Segment the OT network', 'F-05 Remove legacy TLS', 'Quarterly BloodHound review'],
    },
  ],
}

export const findings: Finding[] = [
  {
    id: 'F-01',
    title: 'Unpatched VPN appliance allows unauthenticated remote code execution',
    risk: 'critical',
    cvss: {
      score: 9.3,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N',
      severity: 'critical',
    },
    riskRationale:
      'Kept at Critical: a public exploit exists, and the appliance sits inside the corporate network.',
    likelihood: 5,
    impact: 5,
    asset: 'vpn.brightwater.example (203.0.113.10:443)',
    category: 'Known exploited vulnerability · CWE-787 · ATT&CK T1190',
    description:
      'The SSL VPN runs a firmware version affected by a publicly known pre-authentication memory-corruption flaw listed in CISA’s Known Exploited Vulnerabilities catalogue. The vendor patch was 5 months old.',
    poc: {
      steps: [
        'Fingerprint the firmware version from the login page assets.',
        'With written approval, run a non-destructive proof that executes the id command only.',
        'Stop and notify the IT manager by phone within 20 minutes.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'Tester workstation',
        lines: [
          '$ nmap -sV -p443 203.0.113.10',
          '443/tcp open  ssl/https  [[VendorX SSL-VPN]] 7.2.[[3]]',
          '$ ./poc.py --target vpn.brightwater.example --cmd id',
          '[+] uid=0(root) gid=0(root)',
        ],
      },
      caption: 'Root command execution on the VPN appliance (vendor and exploit details redacted).',
    },
    impactText:
      'Any internet attacker could take over the VPN, capture staff credentials and enter the internal network. This is a common ransomware entry point.',
    remediation: [
      'Apply the vendor patch and reset all local VPN accounts and certificates.',
      'Run the vendor’s integrity check and hunt for indicators of earlier compromise.',
      'Subscribe to the CISA KEV feed and patch listed perimeter flaws within 72 hours.',
    ],
    references: [
      {
        name: 'CISA Known Exploited Vulnerabilities Catalog',
        href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
      },
      { name: 'ATT&CK T1190 Exploit Public-Facing Application', href: attack('T1190') },
    ],
    retest: { status: 'Fixed', note: 'Patched within 48 hours; integrity check clean; credentials rotated.' },
  },
  {
    id: 'F-02',
    title: 'Vulnerable AD CS certificate template (ESC1) lets any user become Domain Admin',
    risk: 'critical',
    cvss: {
      score: 9.4,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H',
      severity: 'critical',
    },
    riskRationale: 'Kept at Critical: one step from any domain account to full control of the domain.',
    likelihood: 5,
    impact: 5,
    asset: 'Template “BW-UserAuth” on CA bw-ca01.corp.brightwater.example',
    category: 'AD CS misconfiguration (ESC1) · CWE-284 · ATT&CK T1649',
    description:
      'The template allows Domain Users to enrol, permits the requester to supply the subject name, and is valid for client authentication.',
    poc: {
      steps: [
        'Find the template with Certipy.',
        'Request a certificate as the test user with the UPN of a Domain Admin.',
        'Authenticate with the certificate and obtain the admin’s NT hash.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'Internal test laptop',
        lines: [
          '$ certipy find -u [[testuser]]@corp.brightwater.example -vulnerable',
          '[!] Template BW-UserAuth: ESC1 — Enrollee supplies subject, Domain Users can enroll',
          '$ certipy req -template BW-UserAuth -upn [[da-admin]]@corp.brightwater.example',
          '[*] Saved certificate to [[da-admin]].pfx',
          '$ certipy auth -pfx [[da-admin]].pfx',
          '[*] Got hash for [[da-admin]]: aad3b435…:[[31d6cfe0d16ae931b73c59d7e0c089c0]]',
        ],
      },
      caption: 'Standard user to Domain Admin through a certificate template.',
    },
    impactText:
      'Full control of every server, workstation and account in the domain, including file shares with design IP and payroll.',
    remediation: [
      'Remove “Enrollee supplies subject” or restrict enrolment to a small admin group.',
      'Require manager approval for templates with client-authentication EKU.',
      'Audit all templates with Certipy or PSPKIAudit quarterly.',
    ],
    references: [
      { name: 'ATT&CK T1649 Steal or Forge Authentication Certificates', href: attack('T1649') },
      { name: 'CWE-284: Improper Access Control', href: cwe(284) },
    ],
    retest: { status: 'Fixed', note: 'Template restricted to PKI admins with approval; no ESC paths found.' },
  },
  {
    id: 'F-03',
    title: 'LLMNR/NBT-NS poisoning captures and relays user credentials',
    risk: 'high',
    cvss: {
      score: 8.6,
      vector: 'CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale: 'Kept at High: needs network access, but works within minutes on any office VLAN.',
    likelihood: 5,
    impact: 4,
    asset: 'Office VLANs 10.10.0.0/16 (all Windows hosts)',
    category: 'Name resolution poisoning · CWE-923 · ATT&CK T1557.001',
    description:
      'Legacy name resolution is enabled and SMB signing is not required on 214 hosts, so captured authentications can be relayed.',
    poc: {
      steps: [
        'Run Responder in analyse mode, then active mode for 30 minutes.',
        'Capture 11 NetNTLMv2 hashes; relay one to a file server without signing.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'Internal test laptop',
        lines: [
          '$ sudo responder -I eth0',
          '[SMB] NTLMv2-SSP Client   : 10.10.[[22.41]]',
          '[SMB] NTLMv2-SSP Username : CORP\\[[j.user]]',
          '$ ntlmrelayx.py -tf no-signing.txt -smb2support',
          '[*] Authenticating against smb://10.10.[[5.12]] as CORP/[[j.user]] SUCCEED',
        ],
      },
      caption: 'Captured and relayed authentication (users and IPs redacted).',
    },
    impactText: 'Gives an insider or malware an easy first set of credentials and access to file shares.',
    remediation: [
      'Disable LLMNR and NBT-NS by Group Policy.',
      'Require SMB signing on all hosts.',
      'Alert on Responder-style traffic.',
    ],
    references: [
      { name: 'ATT&CK T1557.001 LLMNR/NBT-NS Poisoning and SMB Relay', href: attack('T1557.001') },
    ],
    retest: { status: 'Fixed', note: 'GPOs applied; SMB signing required domain-wide.' },
  },
  {
    id: 'F-04',
    title: 'Plant operator workstations reachable from the office network',
    risk: 'medium',
    cvss: {
      score: 5.1,
      vector: 'CVSS:4.0/AV:A/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:L/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale:
      'Kept at Medium as tested; would be Critical if the domain were compromised (see F-02), because the same admins manage the plant.',
    likelihood: 3,
    impact: 4,
    asset: '10.40.0.0/24 (HMI and engineering workstations)',
    category: 'Missing segmentation · CWE-923 · ATT&CK T1021',
    description:
      'No firewall separates office and plant VLANs; RDP and SMB on operator workstations answer from any office host.',
    poc: {
      steps: [
        'From the office laptop, scan 10.40.0.0/24 (approved).',
        'RDP and SMB respond on 9 plant hosts. No login attempted.',
      ],
      mockup: {
        kind: 'table',
        title: 'Port scan · plant VLAN',
        columns: ['Host', 'Role', '3389/RDP', '445/SMB'],
        rows: [
          ['10.40.0.[[21]]', 'HMI line 2', 'open', 'open'],
          ['10.40.0.[[35]]', 'Engineering WS', 'open', 'open'],
          ['10.40.0.[[40]]', 'Historian', 'closed', 'open'],
        ],
        highlightRow: 1,
      },
      caption: 'Plant hosts reachable from the office VLAN.',
    },
    impactText: 'Ransomware in the office could spread to the plant and stop production.',
    remediation: [
      'Firewall the plant network; allow access only through a monitored jump host.',
      'Separate admin accounts for OT.',
    ],
    references: [
      {
        name: 'CISA: Layering network security through segmentation',
        href: 'https://www.cisa.gov/resources-tools/resources/layering-network-security-through-segmentation',
      },
    ],
    retest: {
      status: 'Open',
      note: 'Firewall installed; rules move to enforce mode in the January shutdown window.',
    },
  },
  {
    id: 'F-05',
    title: 'Legacy TLS 1.0 and weak ciphers on the mail gateway',
    risk: 'low',
    cvss: {
      score: 6.3,
      vector: 'CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale:
      'Lowered from Medium to Low: practical attacks need a privileged network position and modern clients negotiate TLS 1.2.',
    likelihood: 1,
    impact: 2,
    asset: 'mail.brightwater.example:443, :587',
    category: 'Weak transport security · CWE-327',
    description: 'TLS 1.0/1.1 and CBC ciphers are still offered.',
    poc: {
      steps: ['Run testssl.sh against the gateway.'],
      mockup: {
        kind: 'terminal',
        title: 'Tester workstation',
        lines: [
          '$ testssl.sh mail.brightwater.example',
          'TLS 1     offered (deprecated)',
          'TLS 1.1   offered (deprecated)',
          'TLS 1.3   not offered',
        ],
      },
      caption: 'Deprecated protocols offered.',
    },
    impactText: 'Weakens confidentiality of mail traffic and fails most customer security questionnaires.',
    remediation: ['Allow only TLS 1.2 and 1.3 with AEAD ciphers.'],
    references: [{ name: 'CWE-327: Use of a Broken or Risky Cryptographic Algorithm', href: cwe(327) }],
    retest: { status: 'Fixed', note: 'TLS 1.2+ only.' },
  },
]
