/**
 * Regulation entries reused by industry and location pages. Each links to our
 * compliance page (href) and the official source (external). Facts behind
 * them are verified in the matching src/data/compliance/*.ts file.
 */
type Tag = 'Mandatory' | 'Sector rule' | 'If applicable' | 'Customer-driven' | 'Voluntary'
type Reg = { name: string; href?: string; external?: string; note: string; tag?: string }

const make = (name: string, href: string | undefined, external: string) => (note: string, tag: Tag) : Reg => ({ name, href, external, note, tag })

export const reg = {
  certIn: make('CERT-In Directions (2022)', '/compliance/cert-in', 'https://www.cert-in.org.in/Directions70B.jsp'),
  dpdp: make('DPDP Act 2023 & Rules 2025', '/compliance/dpdp-act', 'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2190014&reg=3&lang=1'),
  rbi: make('RBI IT governance & cyber directions', '/compliance/rbi', 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562'),
  sebi: make('SEBI CSCRF (2024)', '/compliance/sebi-cscrf', 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724326790365.pdf'),
  irdai: make('IRDAI Cybersecurity Guidelines 2026', '/compliance/irdai', 'https://irdai.gov.in/guidelines'),
  pci: make('PCI DSS v4.0.1', '/compliance/pci-dss', 'https://www.pcisecuritystandards.org/document_library/'),
  iso27001: make('ISO/IEC 27001:2022', '/compliance/iso-27001', 'https://www.iso.org/standard/27001'),
  soc2: make('SOC 2', '/compliance/soc-2', 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2'),
  soc1: make('SOC 1', '/compliance/soc-1', 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1'),
  hipaa: make('HIPAA Security Rule', '/compliance/hipaa', 'https://www.hhs.gov/hipaa/for-professionals/security/index.html'),
  gdpr: make('GDPR', '/compliance/gdpr', 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679'),
  iso42001: make('ISO/IEC 42001:2023', '/compliance/iso-42001', 'https://www.iso.org/standard/42001'),
  nist: make('NIST CSF 2.0', '/compliance/nist-csf', 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf'),
  iec62443: make('ISA/IEC 62443 series', undefined, 'https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards'),
  nciipc: make('NCIIPC (IT Act s.70A)', undefined, 'https://nciipc.gov.in/'),
}
