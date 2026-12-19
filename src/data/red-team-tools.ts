/**
 * Red team toolkit by phase. Open-source and free tools are what I bring;
 * commercial platforms are used when the client licenses them (listed separately,
 * never implied as owned).
 */

export type ToolCategory = {
  id: string
  label: string
  /** One line: what this phase is for */
  blurb: string
  tools: { name: string; use: string; core?: boolean }[]
}

export const redTeamTools: ToolCategory[] = [
  {
    id: 'ad-paths',
    label: 'AD attack paths',
    blurb: 'Map who can reach Domain Admin, and how, before touching anything.',
    tools: [
      { name: 'BloodHound CE', use: 'Active Directory attack-path analysis', core: true },
      { name: 'SharpHound', use: 'AD data collection for BloodHound', core: true },
      { name: 'AzureHound', use: 'Entra ID and Azure relationship collection', core: true },
      { name: 'PlumHound', use: 'BloodHound data analysis and reporting' },
      { name: 'PingCastle', use: 'Active Directory security assessment' },
      { name: 'Purple Knight', use: 'AD and Entra ID security posture' },
      { name: 'Forest Druid', use: 'Tier 0 attack-path discovery' },
      { name: 'ADExplorer', use: 'AD object and directory exploration' },
    ],
  },
  {
    id: 'windows-ad',
    label: 'Windows & AD',
    blurb: 'Kerberos, certificates, relaying and remote management inside the domain.',
    tools: [
      { name: 'NetExec', use: 'Windows and AD network assessment', core: true },
      { name: 'Impacket', use: 'Windows protocols and AD testing', core: true },
      { name: 'Certipy', use: 'AD Certificate Services (AD CS) abuse', core: true },
      { name: 'Rubeus', use: 'Kerberos ticket and roasting attacks', core: true },
      { name: 'Responder', use: 'LLMNR / NBT-NS poisoning and relay set-up', core: true },
      { name: 'Kerbrute', use: 'Kerberos user enumeration and spraying' },
      { name: 'PowerView', use: 'Active Directory enumeration' },
      { name: 'Evil-WinRM', use: 'Windows Remote Management access' },
      { name: 'enum4linux-ng', use: 'SMB and Samba enumeration' },
    ],
  },
  {
    id: 'recon',
    label: 'Recon & OSINT',
    blurb: 'Find the people, domains and exposed services an attacker would start from.',
    tools: [
      { name: 'Nmap', use: 'Network discovery and service fingerprinting', core: true },
      { name: 'Amass', use: 'Attack surface and subdomain mapping' },
      { name: 'Subfinder', use: 'Passive subdomain discovery' },
      { name: 'Shodan', use: 'Internet-facing asset discovery' },
      { name: 'theHarvester', use: 'Emails, names and hosts from public sources' },
      { name: 'SpiderFoot', use: 'Automated OSINT' },
      { name: 'Recon-ng', use: 'Reconnaissance framework' },
      { name: 'Maltego', use: 'OSINT relationship mapping' },
    ],
  },
  {
    id: 'exploit',
    label: 'Vulns & exploitation',
    blurb: 'Confirm what is really exploitable, not just what a scanner flags.',
    tools: [
      { name: 'Metasploit Framework', use: 'Exploit validation', core: true },
      { name: 'Nuclei', use: 'Template-based vulnerability detection' },
      { name: 'Nessus', use: 'Vulnerability assessment' },
      { name: 'Greenbone / OpenVAS', use: 'Vulnerability scanning' },
      { name: 'SearchSploit', use: 'Exploit research' },
    ],
  },
  {
    id: 'credentials',
    label: 'Credentials',
    blurb: 'Show how far one weak password or cached credential really goes.',
    tools: [
      { name: 'Mimikatz', use: 'Windows credential extraction', core: true },
      { name: 'Hashcat', use: 'Password hash auditing', core: true },
      { name: 'pypykatz', use: 'Offline LSASS and credential analysis' },
      { name: 'John the Ripper', use: 'Password security auditing' },
      { name: 'LaZagne', use: 'Locally stored credential exposure' },
    ],
  },
  {
    id: 'c2',
    label: 'Command & control',
    blurb: 'Realistic, controlled implants that your EDR and SOC should catch.',
    tools: [
      { name: 'Sliver', use: 'Open-source C2 framework', core: true },
      { name: 'Mythic', use: 'Modular C2 framework', core: true },
      { name: 'Havoc', use: 'Open-source C2 framework', core: true },
      { name: 'AdaptixC2', use: 'Extensible C2 framework' },
      { name: 'Empire', use: 'Post-exploitation and C2' },
    ],
  },
  {
    id: 'pivot',
    label: 'Pivoting',
    blurb: 'Move between network segments the way a real intruder would.',
    tools: [
      { name: 'Ligolo-ng', use: 'Network pivoting', core: true },
      { name: 'Chisel', use: 'Tunnelling over HTTP' },
      { name: 'SSH tunnelling', use: 'Port forwarding and SOCKS' },
      { name: 'Proxychains', use: 'Routing tools through a pivot' },
      { name: 'Socat', use: 'Relays and connectivity testing' },
    ],
  },
  {
    id: 'phishing',
    label: 'Phishing',
    blurb: 'Authorised social engineering with tracked, reportable results.',
    tools: [
      { name: 'GoPhish', use: 'Phishing campaign simulation', core: true },
      { name: 'Evilginx', use: 'Authorised adversary-in-the-middle (MFA) testing' },
      { name: 'Social-Engineer Toolkit', use: 'Social engineering assessment' },
      { name: 'King Phisher', use: 'Phishing simulation' },
    ],
  },
  {
    id: 'emulation',
    label: 'Emulation & purple',
    blurb: 'Replay specific ATT&CK techniques and measure what you detect.',
    tools: [
      { name: 'MITRE Caldera', use: 'Automated adversary emulation', core: true },
      { name: 'Atomic Red Team', use: 'ATT&CK technique validation', core: true },
      { name: 'ATT&CK Navigator', use: 'Technique coverage mapping' },
      { name: 'Infection Monkey', use: 'Network security validation' },
    ],
  },
  {
    id: 'reporting',
    label: 'Reporting',
    blurb: 'Track every action so the report matches what really happened.',
    tools: [
      { name: 'Ghostwriter', use: 'Engagement management and reporting', core: true },
      { name: 'VECTR', use: 'Purple-team test tracking' },
      { name: 'Dradis', use: 'Assessment reporting' },
      { name: 'Faraday', use: 'Collaborative findings management' },
    ],
  },
]

/** Licensed platforms: used when the client provides the licence. */
export const licensedPlatforms = [
  'Cobalt Strike',
  'Brute Ratel C4',
  'AttackIQ',
  'Cymulate',
  'SCYTHE',
  'PlexTrac',
  'Microsoft Attack Simulation Training',
]

export const toolCount = redTeamTools.reduce((n, c) => n + c.tools.length, 0)
