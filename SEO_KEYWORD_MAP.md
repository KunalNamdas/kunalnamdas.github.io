# SEO keyword map

Each page has one primary keyword, so pages don't compete with each other in search. The tables are generated from the page data in `src/data/services`, `src/data/compliance`, `src/data/industries`, `src/data/locations`, `src/data/solutions` and the MDX content in `src/content`. Update it whenever a page's keyword, title or H1 changes.

Placement rules (spec section 11): the keyword appears in the slug (or a close variant), the `<title>` (60 characters or fewer), the meta description (140 to 160 characters), the H1, the first 100 words, at least one H2, the hero illustration's alt text and the OG title. All of these were checked against the rendered HTML of every page in the table.

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/cybersecurity` | cybersecurity services | Cybersecurity Services: VAPT, Pentesting & vCISO \| Zenforce (59) | 160 | Cybersecurity services matched to the problem you actually have | How to choose between our cybersecurity services |
| `/cybersecurity/vapt` | VAPT services in India | VAPT Services in India \| Manual Testing & Retest \| Zenforce (58) | 153 | VAPT services in India, delivered by a Pune team that retests every fix | What VAPT services in India include, and why both halves matter |
| `/cybersecurity/penetration-testing` | penetration testing services | Penetration Testing Services \| Manual-First \| Zenforce (54) | 156 | Penetration testing services that think like real attackers | What our penetration testing services are, and what they are not |
| `/cybersecurity/cloud-security-assessment` | cloud security assessment | Cloud Security Assessment & CSPM Review \| Zenforce (50) | 158 | A cloud security assessment that turns alert noise into a short list of decisions | What a cloud security assessment covers |
| `/cybersecurity/penetration-testing/api` | API penetration testing | API Penetration Testing & API Security Testing \| Zenforce (57) | 153 | API penetration testing for the endpoints attackers target first | Why API penetration testing is its own discipline |
| `/cybersecurity/penetration-testing/cloud` | cloud penetration testing | Cloud Penetration Testing: AWS, Azure & GCP \| Zenforce (54) | 150 | Cloud penetration testing for AWS, Azure and GCP | What cloud penetration testing means in practice |
| `/cybersecurity/penetration-testing/mobile-application` | mobile app penetration testing | Mobile App Penetration Testing for Android & iOS \| Zenforce (59) | 159 | Mobile app penetration testing for Android and iOS | What mobile app penetration testing covers |
| `/cybersecurity/penetration-testing/network` | network penetration testing | Network Penetration Testing Services \| Zenforce (47) | 155 | Network penetration testing, from the internet to the domain controller | What network penetration testing includes |
| `/cybersecurity/penetration-testing/network/external` | external network penetration testing | External Network Penetration Testing \| Zenforce (47) | 156 | External network penetration testing for everything you expose to the internet | What external network penetration testing covers |
| `/cybersecurity/penetration-testing/network/internal` | internal network penetration testing | Internal Network Penetration Testing \| Zenforce (47) | 154 | Internal network penetration testing: how far one compromised laptop can go | What internal network penetration testing is |
| `/cybersecurity/penetration-testing/web-application` | web application penetration testing | Web Application Penetration Testing Services \| Zenforce (55) | 151 | Web application penetration testing that finds what scanners miss | What web application penetration testing actually is |
| `/cybersecurity/red-teaming` | red team assessment | Red Team Assessment India \| Adversary Simulation \| Zenforce (59) | 150 | Red team assessment: test whether you would notice a real attack | What a red team assessment is |
| `/cybersecurity/secure-code-review` | secure code review | Secure Code Review Services \| Source Code Audit \| Zenforce (58) | 146 | Secure code review that reads your code like an attacker would | What a secure code review is |
| `/cybersecurity/virtual-ciso` | virtual CISO services | Virtual CISO Services in India \| vCISO \| Zenforce (49) | 153 | Virtual CISO services: security leadership without a full-time hire | What virtual CISO services include |
| `/cybersecurity/vulnerability-assessment` | vulnerability assessment services | Vulnerability Assessment Services, Verified \| Zenforce (54) | 154 | Vulnerability assessment services without the false-positive noise | What our vulnerability assessment services include |
| `/ai-security` | AI penetration testing | AI Penetration Testing Services for LLMs \| Zenforce (51) | 157 | AI penetration testing services for chatbots, RAG and agents | Why AI penetration testing is a discipline of its own |
| `/ai-security/agentic-ai-mcp-security` | agentic AI security | Agentic AI Security & MCP Server Testing \| Zenforce (51) | 155 | Agentic AI security for systems that act, not just answer | Why agentic AI security needs a new threat model |
| `/ai-security/ai-governance` | AI governance consulting | AI Governance Consulting: ISO 42001 & EU AI Act \| Zenforce (58) | 156 | AI governance consulting that engineers can actually follow | What AI governance consulting means in practice |
| `/ai-security/ai-red-teaming` | AI red teaming | AI Red Teaming Services: Jailbreaks & Guardrails \| Zenforce (59) | 154 | AI red teaming that finds where your guardrails give way | What AI red teaming is, and how it differs from an LLM pentest |
| `/ai-security/llm-penetration-testing` | LLM penetration testing | LLM Penetration Testing \| OWASP LLM Top 10 \| Zenforce (53) | 155 | LLM penetration testing mapped to all ten OWASP LLM risks | What an LLM pentest covers |
| `/ai-security/rag-security` | RAG security testing | RAG Security Testing: Vector DB & Retrieval \| Zenforce (54) | 147 | RAG security testing that keeps every answer in its lane | Where RAG systems leak, and what RAG security testing checks |

## Keeping pages apart

- **VAPT vs penetration testing:** `/cybersecurity/vapt` targets "VAPT services in India", the term Indian buyers and auditors use. `/cybersecurity/penetration-testing` targets "penetration testing services", the global phrasing. The two pages link to each other.
- **Network hub vs its children:** the hub targets the generic "network penetration testing". The child pages own the "internal" and "external" variants.
- **Cloud pentest vs cloud assessment:** "cloud penetration testing" is about attack paths; "cloud security assessment" is about configuration posture. The search intent differs.
- **Red teaming vs AI red teaming:** `/cybersecurity/red-teaming` covers adversary simulation against the organisation. `/ai-security/ai-red-teaming` covers model behaviour and guardrails.
- **AI hub vs LLM page:** the hub targets the broad "AI penetration testing". The LLM page targets "LLM penetration testing" and the OWASP LLM Top 10.
- **Cybersecurity hub:** targets "cybersecurity services", a broad navigational term that routes visitors to the specific pages.

## Compliance, industry, location and tool pages (Phase 4)

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/compliance` | cybersecurity compliance services | Cybersecurity Compliance Services in India \| Zenforce (53) | 158 | Cybersecurity compliance services that end in audit-ready evidence | Cybersecurity compliance services built around testing, not templates |
| `/compliance/cert-in` | CERT-In compliance | CERT-In Compliance \| 6-Hour Reporting & Audits \| Zenforce (57) | 157 | CERT-In compliance that holds up when an incident starts the clock | What CERT-In compliance actually requires |
| `/compliance/dpdp-act` | DPDP Act compliance consultant | DPDP Act Compliance Consultant \| DPDP Rules 2025 \| Zenforce (59) | 157 | A DPDP Act compliance consultant for the 18-month countdown | What you get from a DPDP Act compliance consultant |
| `/compliance/gap-assessment` | cybersecurity gap assessment | Cybersecurity Gap Assessment \| Multi-Framework \| Zenforce (57) | 155 | A cybersecurity gap assessment that tells you what to fix first | What a good cybersecurity gap assessment includes |
| `/compliance/gdpr` | GDPR compliance consultant | GDPR Compliance Consultant \| Article 32 Security \| Zenforce (59) | 158 | A GDPR compliance consultant for the security half of the law | What you get from a GDPR compliance consultant |
| `/compliance/hipaa` | HIPAA compliance consultant | HIPAA Compliance Consultant \| Security Rule \| Zenforce (54) | 151 | A HIPAA compliance consultant for teams serving US healthcare | What you get from a HIPAA compliance consultant |
| `/compliance/irdai` | IRDAI cyber security guidelines | IRDAI Cyber Security Guidelines 2026 \| Readiness \| Zenforce (59) | 153 | IRDAI cyber security guidelines, mapped to what you run | What the IRDAI cyber security guidelines cover |
| `/compliance/iso-27001` | ISO 27001 certification in India | ISO 27001 Certification in India \| 2022 Readiness \| Zenforce (60) | 155 | ISO 27001 certification in India, without the paperwork maze | What ISO 27001 certification in India actually requires |
| `/compliance/iso-42001` | ISO 42001 certification | ISO 42001 Certification Readiness \| AI Management \| Zenforce (60) | 154 | ISO 42001 certification readiness with real AI testing behind it | What ISO 42001 certification asks of an AI organisation |
| `/compliance/nist-csf` | NIST CSF 2.0 assessment | NIST CSF 2.0 Assessment \| Target Profiles \| Zenforce (52) | 158 | A NIST CSF 2.0 assessment that tests, not just scores | An 8-week NIST CSF 2.0 assessment |
| `/compliance/pci-dss` | PCI DSS compliance in India | PCI DSS Compliance in India \| v4.0.1 Readiness \| Zenforce (57) | 157 | PCI DSS compliance in India, starting with a smaller scope | What PCI DSS compliance in India means under v4.0.1 |
| `/compliance/rbi` | RBI cyber security audit | RBI Cyber Security Audit \| Banks & NBFCs \| Zenforce (51) | 154 | RBI cyber security audit readiness for banks and NBFCs | A 12-week plan for your next RBI cyber security audit |
| `/compliance/sebi-cscrf` | SEBI CSCRF compliance | SEBI CSCRF Compliance \| VAPT & Cyber Audit \| Zenforce (53) | 151 | SEBI CSCRF compliance with VAPT that fits the cadence | How SEBI CSCRF compliance works |
| `/compliance/soc-1` | SOC 1 readiness | SOC 1 Readiness \| ICFR Controls for Service Firms \| Zenforce (60) | 158 | SOC 1 readiness for services your clients’ auditors depend on | What you get from SOC 1 readiness |
| `/compliance/soc-2` | SOC 2 readiness consultant | SOC 2 Readiness Consultant \| Type I & Type II \| Zenforce (56) | 159 | A SOC 2 readiness consultant for teams with a deal on the line | What a SOC 2 readiness consultant delivers before the auditor arrives |
| `/compliance/vendor-risk-assessment` | vendor risk assessment | Vendor Risk Assessment \| Third-Party Security \| Zenforce (56) | 159 | A vendor risk assessment that looks past the questionnaire | Why a vendor risk assessment needs more than a questionnaire |
| `/in` | cybersecurity company in India | Cybersecurity Company in India \| VAPT & Audits \| Zenforce (57) | 154 | A cybersecurity company in India, built for Indian regulation | What a cybersecurity company in India has to cover |
| `/industries` | cybersecurity by industry | Cybersecurity by Industry \| Regulated Sectors \| Zenforce (56) | 159 | Cybersecurity by industry, shaped by how each sector is attacked | Why cybersecurity by industry beats a generic checklist |
| `/industries/banking-nbfc` | cybersecurity for NBFCs | Cybersecurity for NBFCs & Banks \| RBI VA/PT \| Zenforce (54) | 157 | Cybersecurity for NBFCs and banks, on RBI’s cadence | Why cybersecurity for NBFCs and banks is hard |
| `/industries/e-commerce` | e-commerce security testing | E-commerce Security Testing \| Checkout & API \| Zenforce (55) | 158 | E-commerce security testing from cart to checkout | Where e-commerce security testing finds the losses |
| `/industries/edtech` | edtech cybersecurity | EdTech Cybersecurity \| Student Data & DPDP \| Zenforce (53) | 160 | EdTech cybersecurity built around children’s data | What makes EdTech cybersecurity different |
| `/industries/fintech` | fintech cybersecurity | Fintech Cybersecurity \| API & App Pentesting \| Zenforce (55) | 153 | Fintech cybersecurity for products that move money | Why fintech cybersecurity is different |
| `/industries/government-psu` | government cybersecurity audit | Government Cybersecurity Audit Readiness \| PSU \| Zenforce (57) | 157 | Government cybersecurity audit readiness, done properly | What a government cybersecurity audit has to cover |
| `/industries/healthcare` | healthcare cybersecurity | Healthcare Cybersecurity \| Hospitals & Labs \| Zenforce (54) | 156 | Healthcare cybersecurity that protects patients and uptime | Why healthcare cybersecurity is a hard problem |
| `/industries/insurance` | insurance cybersecurity | Insurance Cybersecurity \| IRDAI 2026 Readiness \| Zenforce (57) | 159 | Insurance cybersecurity for policies, claims and partners | Why insurance cybersecurity starts with the data |
| `/industries/manufacturing-ot` | OT security assessment | OT Security Assessment \| Manufacturing & ICS \| Zenforce (55) | 151 | An OT security assessment that keeps the plant running | Why an OT security assessment starts in IT |
| `/industries/saas` | SaaS security testing | SaaS Security Testing \| Pentest for SOC 2 & ISO \| Zenforce (58) | 159 | SaaS security testing that unblocks enterprise deals | Why SaaS security testing needs a different approach |
| `/industries/stockbrokers-amcs` | cybersecurity for stockbrokers | Cybersecurity for Stockbrokers & AMCs \| CSCRF \| Zenforce (56) | 158 | Cybersecurity for stockbrokers and AMCs under CSCRF | Cybersecurity for stockbrokers under real-time pressure |
| `/locations/ahmedabad` | cybersecurity company for Ahmedabad | Cybersecurity Company for Ahmedabad & GIFT City \| Zenforce (58) | 149 | A cybersecurity company for Ahmedabad and GIFT City | A cybersecurity company for Ahmedabad’s GIFT IFSC entities |
| `/locations/australia` | penetration testing for Australian companies | Penetration Testing for Australian Companies \| Zenforce (55) | 149 | Penetration testing for Australian companies, on your afternoon | Penetration testing for Australian companies: Essential Eight, CPS 234 and privacy |
| `/locations/bengaluru` | penetration testing in Bengaluru | Penetration Testing in Bengaluru \| SaaS & AI \| Zenforce (55) | 152 | Penetration testing in Bengaluru for SaaS and AI teams | What product teams need from penetration testing in Bengaluru |
| `/locations/chennai` | cybersecurity company for Chennai | Cybersecurity Company for Chennai \| IT/OT & VAPT \| Zenforce (59) | 154 | A cybersecurity company for Chennai’s plants, products and banks | A cybersecurity company for Chennai’s manufacturing corridor |
| `/locations/delhi-ncr` | cybersecurity services in Delhi NCR | Cybersecurity Services in Delhi NCR \| VAPT \| Zenforce (53) | 157 | Cybersecurity services in Delhi NCR, from ministries to marketplaces | Cybersecurity services in Delhi NCR for the public sector |
| `/locations/hyderabad` | VAPT company for Hyderabad | VAPT Company for Hyderabad GCCs & Pharma \| Zenforce (51) | 149 | A VAPT company for Hyderabad’s GCCs and life sciences | A VAPT company for Hyderabad’s global capability centres |
| `/locations/mumbai` | cybersecurity company for Mumbai | Cybersecurity Company for Mumbai BFSI \| VAPT \| Zenforce (55) | 142 | A cybersecurity company for Mumbai’s financial sector | A cybersecurity company for Mumbai’s regulated finance |
| `/locations/pune` | cybersecurity company in Pune | Cybersecurity Company in Pune \| VAPT & Compliance \| Zenforce (60) | 159 | A cybersecurity company in Pune that can be in your office tomorrow | A cybersecurity company in Pune for IT, BFSI and manufacturing |
| `/locations/pune/iso-27001-consultant` | ISO 27001 consultant in Pune | ISO 27001 Consultant in Pune \| 2022 Readiness \| Zenforce (56) | 154 | An ISO 27001 consultant in Pune who sits at your table | Why an ISO 27001 consultant in Pune makes the project easier |
| `/locations/pune/penetration-testing` | penetration testing company in Pune | Penetration Testing Company in Pune \| Manual \| Zenforce (55) | 153 | A penetration testing company in Pune for teams that ship weekly | A penetration testing company in Pune built around product teams |
| `/locations/pune/vapt` | VAPT services in Pune | VAPT Services in Pune \| Fixed INR Quotes \| Zenforce (51) | 156 | VAPT services in Pune, scoped for the auditor who will read them | Who asks for VAPT services in Pune, and who reads the report |
| `/locations/singapore` | penetration testing for Singapore companies | Penetration Testing for Singapore Companies \| Zenforce (54) | 156 | Penetration testing for Singapore companies, on nearly the same clock | Penetration testing for Singapore companies under MAS TRM and the PDPA |
| `/locations/uae` | cybersecurity services in UAE | Cybersecurity Services in UAE \| Dubai & Abu Dhabi \| Zenforce (60) | 145 | Cybersecurity services in UAE, an hour and a half away | Cybersecurity services in UAE across a layered set of rules |
| `/locations/uae/vapt` | VAPT services in UAE | VAPT Services in UAE \| Dubai & Abu Dhabi \| Zenforce (51) | 152 | VAPT services in UAE, delivered during your business day | Where demand for VAPT services in UAE comes from |
| `/locations/uk` | penetration testing for UK companies | Penetration Testing for UK Companies \| Zenforce (47) | 155 | Penetration testing for UK companies, with your mornings covered | Penetration testing for UK companies: Cyber Essentials and UK GDPR |
| `/locations/usa` | cybersecurity services for US companies | Cybersecurity Services for US Companies \| Zenforce (50) | 153 | Cybersecurity services for US companies, while you sleep | How cybersecurity services for US companies work across time zones |
| `/locations/usa/penetration-testing` | penetration testing for US companies | Penetration Testing for US Companies \| Offshore \| Zenforce (58) | 155 | Penetration testing for US companies, without the US price tag | Why choose India-based penetration testing for US companies |
| `/tools/framework-finder` | compliance framework finder | Compliance Framework Finder \| Free Tool \| Zenforce (50) | 160 | Compliance framework finder for Indian and global teams | How the compliance framework finder ranks results |

The `/locations` hub has no primary keyword. It is a navigation page that links to the location pages above.

## Keeping Phase 4 pages apart

- **Pune:** the homepage targets "VAPT company in Pune". `/locations/pune` targets the broader "cybersecurity company in Pune". The three Pune service pages each own one service term: "VAPT services in Pune", "penetration testing company in Pune" and "ISO 27001 consultant in Pune". The homepage and `/locations/pune/vapt` are close ("VAPT company" against "VAPT services"). Watch Search Console, and if they compete, move the homepage to a brand-led title. `/cybersecurity/vapt` no longer mentions Pune in its title.
- **National against local:** `/cybersecurity/vapt` owns "VAPT services in India", `/in` owns "cybersecurity company in India" and `/locations/uae/vapt` owns "VAPT services in UAE". `/cybersecurity/penetration-testing` owns the generic "penetration testing services". The country and city pages use "for [country] companies" or "in [city]" variants.
- **Cities without an office:** Mumbai, Chennai, Ahmedabad and Hyderabad use "… for [city]" rather than "… in [city]", because there is no office in those cities. Bengaluru and Delhi NCR use "in" with service phrasing ("penetration testing in Bengaluru", "cybersecurity services in Delhi NCR"), and both pages say clearly that they are served remotely.
- **Compliance against service pages:** compliance pages target the framework ("ISO 27001 certification in India", "SOC 2 readiness consultant"). Service pages target the testing type. `/ai-security/ai-governance` owns "AI governance consulting". `/compliance/iso-42001` owns "ISO 42001 certification".
- **Industries:** each industry page targets "[industry] cybersecurity" or a close variant. `/industries/manufacturing-ot` targets "OT security assessment" because there is no OT service page.
- **CERT-In:** `/compliance/cert-in` targets "CERT-In compliance". "CERT-In VAPT" and "CERT-In empanelled" are covered in its copy, but not targeted. Zenforce does not claim empanelment.

## Case studies, resources, glossary and tools (Phase 5)

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/case-studies` | cybersecurity case studies | Cybersecurity Case Studies: Pentest & Compliance \| Zenforce (59) | 155 | Cybersecurity case studies from the attacker’s side | Browse cybersecurity case studies by service and industry |
| `/case-studies/aws-ci-token-to-admin` | AWS privilege escalation case study | AWS Privilege Escalation Case Study: CI Token \| Zenforce (56) | 154 | AWS privilege escalation case study: from a leaked CI token to account admin | Attack chain in this AWS privilege escalation case study |
| `/case-studies/ecommerce-checkout-price-manipulation` | price manipulation vulnerability case study | Price Manipulation Vulnerability Case Study \| Zenforce (54) | 156 | Price manipulation vulnerability case study: negative quantities, positive refunds | Attack chain in this price manipulation vulnerability case study |
| `/case-studies/edtech-dpdp-readiness` | DPDP compliance case study | DPDP Compliance Case Study: EdTech & Children \| Zenforce (56) | 160 | DPDP compliance case study: readiness for an EdTech handling children’s data | How this DPDP compliance case study unfolded |
| `/case-studies/fintech-lending-api-bola` | BOLA vulnerability case study | BOLA Vulnerability Case Study: Lending API \| Zenforce (53) | 156 | BOLA vulnerability case study: one ID change exposed every borrower’s KYC | Attack chain in this BOLA vulnerability case study |
| `/case-studies/healthcare-saas-s3-phi-exposure` | S3 bucket misconfiguration case study | S3 Bucket Misconfiguration Case Study (PHI) \| Zenforce (54) | 159 | S3 bucket misconfiguration case study: verbose errors pointed straight at patient records | Attack chain in this S3 bucket misconfiguration case study |
| `/case-studies/llm-chatbot-indirect-prompt-injection` | indirect prompt injection case study | Indirect Prompt Injection Case Study: LLM Bot \| Zenforce (56) | 158 | Indirect prompt injection case study: a PDF that made the support bot leak data | Attack chain in this indirect prompt injection case study |
| `/case-studies/pune-manufacturing-network-domain-admin` | network penetration testing case study | Network Penetration Testing Case Study: Pune \| Zenforce (55) | 154 | Network penetration testing case study: exposed RDP to domain admin at a Pune manufacturer | Attack chain in this network penetration testing case study |
| `/case-studies/saas-soc2-type1-90-days` | SOC 2 Type 1 readiness case study | SOC 2 Type 1 Readiness Case Study: 90 Days \| Zenforce (53) | 160 | SOC 2 Type 1 readiness case study: audit-ready in 90 days for an enterprise deal | Readiness path in this SOC 2 Type 1 readiness case study |
| `/glossary` | cybersecurity glossary | Cybersecurity Glossary: VAPT, BOLA, SSRF & More \| Zenforce (58) | 156 | Cybersecurity glossary in plain English | Cybersecurity glossary A–Z |
| `/resources` | cybersecurity resources | Cybersecurity Resources: Reports & Tools \| Zenforce (51) | 160 | Free cybersecurity resources for teams that ship | Cybersecurity resources that show what you get |
| `/resources/field-notes` | breach analysis | Breach Analysis Field Notes: Real Attacks \| Zenforce (52) | 152 | Breach analysis field notes from real attacks | Latest breach analysis |
| `/resources/field-notes/bybit-hack-safe-wallet-supply-chain` | Bybit hack analysis | Bybit Hack Analysis 2025: Supply-Chain Lessons \| Zenforce (57) | 159 | Bybit hack analysis: how a wallet supply-chain attack stole about $1.5 billion | Lessons from our Bybit hack analysis |
| `/resources/field-notes/snowflake-customer-breaches-infostealer-credentials` | Snowflake breach analysis | Snowflake Breach Analysis 2024: MFA Lessons \| Zenforce (54) | 160 | Snowflake breach analysis: stolen passwords, no MFA, about 165 organisations exposed | Lessons from our Snowflake breach analysis |
| `/resources/sample-security-report` | sample VAPT report | Sample VAPT Report (PDF) \| Pentest Report Example \| Zenforce (60) | 160 | Sample VAPT report: see exactly what you get | Download the sample VAPT report PDF |
| `/resources/security-checklists` | security checklists | Security Checklists: Web, API, Cloud, ISO, SOC 2 \| Zenforce (59) | 159 | Security checklists your team can use today | Download free security checklists |
| `/tools/vapt-cost-estimator` | VAPT cost estimator | VAPT Cost Estimator: Free Testing-Days Calculator \| Zenforce (60) | 160 | VAPT cost estimator: see the effort before you talk to anyone | What changes the VAPT cost estimate |

## Keeping Phase 5 pages apart

- **Case studies against service pages:** each case study targets "[topic] case study" (for example "BOLA vulnerability case study"), never the service term. `/cybersecurity/penetration-testing/api` keeps "API penetration testing"; the case study links to it.
- **Sample report against VAPT pages:** `/resources/sample-security-report` owns "sample VAPT report" (and the close variant "pentest report example" in its title). `/cybersecurity/vapt` keeps "VAPT services in India".
- **Estimator against pricing intent:** `/tools/vapt-cost-estimator` owns "VAPT cost estimator". The planned blog post on VAPT cost (Phase 6) should target "VAPT cost in India" and link to the tool, not compete with it.
- **Field notes:** each note targets "[incident] analysis" ("Bybit hack analysis", "Snowflake breach analysis"); the hub owns "breach analysis".
- **Glossary:** `/glossary` owns "cybersecurity glossary". Individual terms are anchors, not pages, so they do not compete with service pages for terms such as "VAPT" or "penetration testing".

## Solutions by challenge

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/solutions` | cybersecurity solutions | Cybersecurity Solutions by Business Challenge \| Zenforce (56) | 157 | Cybersecurity solutions for the problem in front of you | Cybersecurity solutions by challenge |
| `/solutions/pre-launch-security` | pre-launch security testing | Pre-Launch Security Testing for New Products \| Zenforce (55) | 158 | Pre-launch security testing that fits your release date | Why pre-launch security testing pays for itself |
| `/solutions/customer-security-review` | customer security review | Pass a Customer Security Review Faster \| Zenforce (49) | 156 | Pass the customer security review that is holding up your deal | What a customer security review actually checks |
| `/solutions/compliance-readiness` | compliance readiness consulting | Compliance Readiness Consulting: ISO 27001, SOC 2 \| Zenforce (60) | 159 | Compliance readiness consulting that gets you to audit day prepared | What compliance readiness consulting covers |
| `/solutions/cloud-security` | cloud security for startups | Cloud Security for Startups: AWS, Azure & GCP \| Zenforce (56) | 158 | Cloud security for startups that outgrew their first cloud account | Where cloud security for startups usually breaks |
| `/solutions/security-leadership` | startup security program | Startup Security Program: Build It Without a CISO \| Zenforce (60) | 158 | A startup security program that someone actually owns | Why a startup security program stalls without an owner |
| `/solutions/payment-security` | payment security testing | Payment Security Testing for Fintech & Commerce \| Zenforce (58) | 157 | Payment security testing for every step where money moves | Why payment security testing is mostly about logic |

## Keeping solution pages apart

- Solution pages target the situation, not the service term. `/solutions/cloud-security` owns "cloud security for startups"; "cloud security assessment" and "cloud penetration testing" stay with the service pages.
- `/solutions/compliance-readiness` owns "compliance readiness consulting"; `/compliance/gap-assessment` keeps "cybersecurity gap assessment" and each framework page keeps its own term.
- `/solutions/security-leadership` owns "startup security program"; `/cybersecurity/virtual-ciso` keeps "virtual CISO services".
- `/solutions/payment-security` owns "payment security testing"; `/compliance/pci-dss` keeps "PCI DSS compliance in India".

## Blog (Phase 6)

Posts live in `src/content/blog/*.mdx`; categories and authors in `src/data/blog.ts`. The zod schema in `src/content/schema.ts` enforces title and description lengths at build time. Category pages target broad "[topic] blog" phrases; tag pages are `noindex, follow` and stay out of the sitemap.

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/blog` | cybersecurity blog | Cybersecurity Blog: VAPT, AI & Compliance Guides \| Zenforce (59) | 156 | Cybersecurity blog from people who test for a living | Latest from the cybersecurity blog |
| `/blog/category/vapt-pentesting` | penetration testing blog | Penetration Testing Blog: VAPT Guides \| Zenforce (48) | 146 | Penetration testing blog: VAPT, explained by testers | Posts in … |
| `/blog/category/ai-security` | ai security blog | AI Security Blog: LLM & Chatbot Testing \| Zenforce (50) | 146 | AI security blog: how LLM apps break, and how to test them | Posts in … |
| `/blog/category/compliance` | compliance blog | Compliance Blog: ISO 27001, SOC 2, DPDP \| Zenforce (50) | 144 | Compliance blog: ISO 27001, SOC 2, DPDP and PCI DSS in practice | Posts in … |
| `/blog/category/cloud-security` | cloud security blog | Cloud Security Blog: AWS, Azure & GCP \| Zenforce (48) | 145 | Cloud security blog: attack paths and fixes for AWS, Azure and GCP | Posts in … |
| `/blog/category/buyer-guides` | security buyer guides | Security Buyer Guides: VAPT Cost & Vendors \| Zenforce (53) | 151 | Security buyer guides: pricing, vendors and what to ask | Posts in … |
| `/blog/api-penetration-testing-checklist` | API penetration testing checklist | API Penetration Testing Checklist: OWASP Top 10 \| Zenforce (58) | 159 | API penetration testing checklist (OWASP API Security Top 10) | Quick API penetration testing checklist |
| `/blog/cloud-penetration-testing-aws` | AWS penetration testing | AWS Penetration Testing: What’s Allowed & Tested \| Zenforce (59) | 158 | AWS penetration testing: what’s allowed and what’s tested | What AWS penetration testing checks |
| `/blog/dpdp-act-compliance-checklist` | DPDP Act compliance checklist | DPDP Act Compliance Checklist for Startups (2026) \| Zenforce (60) | 159 | DPDP Act compliance checklist for startups | A one-page DPDP Act compliance checklist |
| `/blog/how-to-choose-a-vapt-company-in-pune` | how to choose a VAPT company | How to Choose a VAPT Company in Pune: Checklist \| Zenforce (58) | 159 | How to choose a VAPT company in Pune: a buyer’s checklist | How to choose a VAPT company: a checklist for vendor calls |
| `/blog/how-to-pentest-an-ai-chatbot` | pentest an AI chatbot | How to Pentest an AI Chatbot or LLM App: Method \| Zenforce (58) | 156 | How to pentest an AI chatbot: a step-by-step methodology | Why you cannot pentest an AI chatbot like a website |
| `/blog/internal-vs-external-network-penetration-testing` | internal vs external network penetration testing | Internal vs External Network Penetration Testing \| Zenforce (59) | 158 | Internal vs external network penetration testing: which do you need? | Internal vs external network penetration testing, side by side |
| `/blog/iso-27001-certification-process-india` | ISO 27001 certification process | ISO 27001 Certification Process in India \| Zenforce (51) | 160 | ISO 27001 certification process in India, step by step (2022 edition) | A realistic ISO 27001 certification process timeline |
| `/blog/owasp-top-10-for-llm-applications` | OWASP Top 10 for LLM Applications | OWASP Top 10 for LLM Applications, Explained \| Zenforce (55) | 159 | OWASP Top 10 for LLM Applications, explained with real attacks | How to use the OWASP Top 10 for LLM Applications in practice |
| `/blog/pci-dss-v4-requirements-india` | PCI DSS v4 requirements | PCI DSS v4 Requirements Explained for India \| Zenforce (54) | 159 | PCI DSS v4 requirements explained for Indian payment companies | The 12 PCI DSS v4 requirements |
| `/blog/soc-1-vs-soc-2-vs-iso-27001` | SOC 1 vs SOC 2 vs ISO 27001 | SOC 1 vs SOC 2 vs ISO 27001: Which Do You Need? \| Zenforce (58) | 159 | SOC 1 vs SOC 2 vs ISO 27001: which one do you need? | SOC 1 vs SOC 2 vs ISO 27001, side by side |
| `/blog/vapt-cost-in-india` | VAPT cost in India | VAPT Cost in India: What Drives the Price (2026) \| Zenforce (59) | 156 | VAPT cost in India: what actually drives the price | The factors that drive VAPT cost in India |
| `/blog/what-is-vapt` | what is VAPT | What is VAPT? A Complete Guide for Indian Teams \| Zenforce (58) | 158 | What is VAPT? A complete guide for Indian businesses | What is VAPT, in one paragraph |

## Keeping blog posts apart from service and location pages

- **Informational vs commercial intent.** Posts target questions ("what is VAPT", "how to choose a VAPT company", "SOC 1 vs SOC 2 vs ISO 27001"); service, compliance and location pages keep the commercial terms ("VAPT services in India", "VAPT services in Pune", "SOC 2 readiness consultant"). Each post links to the matching service page in its body and in the Related services box.
- **`/blog/vapt-cost-in-india` vs `/tools/vapt-cost-estimator`:** the post owns "VAPT cost in India" and sends readers to the estimator, which owns "VAPT cost estimator".
- **`/blog/iso-27001-certification-process-india` vs `/compliance/iso-27001`:** the post owns the process query ("ISO 27001 certification process"); the compliance page keeps "ISO 27001 certification in India". `/locations/pune/iso-27001-consultant` keeps the local term.
- **`/blog/pci-dss-v4-requirements-india` vs `/compliance/pci-dss`:** "PCI DSS v4 requirements" vs "PCI DSS compliance in India".
- **`/blog/cloud-penetration-testing-aws` vs `/cybersecurity/penetration-testing/cloud`:** the post owns "AWS penetration testing" (policy and checks on one provider); the service page keeps "cloud penetration testing".
- **`/blog/internal-vs-external-network-penetration-testing`** owns the comparison; the two network service pages keep "internal network penetration testing" and "external network penetration testing".
- **`/blog/owasp-top-10-for-llm-applications` vs `/ai-security/llm-penetration-testing`:** list explainer vs "LLM penetration testing". `/blog/how-to-pentest-an-ai-chatbot` owns the how-to ("pentest an AI chatbot").
- **Drafts:** the 20 outlines in `src/content/blog/_drafts/` were checked against this map; see `CONTENT_CALENDAR.md` for their keywords and dates.

## Company and conversion pages (Phase 7)

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/company/about` | offensive security company | About Zenforce: Offensive Security Company, Pune \| Zenforce (59) | 158 | An offensive security company that tests like attackers and explains like engineers | Why we built an offensive security company around proof |
| `/company/methodology` | penetration testing methodology | Penetration Testing Methodology: 7 Steps \| Zenforce (51) | 159 | Our penetration testing methodology, in seven steps | What our penetration testing methodology is built on |
| `/company/trust` | pentest data handling | Pentest Data Handling, NDA & Security \| Zenforce (48) | 150 | Pentest data handling: how we protect your data before, during and after testing | Why pentest data handling is part of the service |
| `/pricing` | penetration testing pricing | Penetration Testing Pricing & Engagement Models \| Zenforce (58) | 155 | Penetration testing pricing that matches how you ship | How penetration testing pricing is worked out |
| `/careers` | cybersecurity jobs in Pune | Cybersecurity Jobs in Pune: Pentesters & GRC \| Zenforce (55) | 148 | Cybersecurity jobs in Pune for people who like to break things properly | Current cybersecurity jobs in Pune |
| `/partners` | cybersecurity partner program | Cybersecurity Partner Program: Referral & Channel \| Zenforce (60) | 155 | A cybersecurity partner program for firms your clients already trust | What our cybersecurity partner program gives your clients |
| `/contact` | request a pentest quote | Request a Pentest Quote \| Contact Zenforce, Pune (48) | 155 | Request a pentest quote in four short steps | Before you request a pentest quote |
| `/responsible-disclosure` | responsible disclosure policy | Responsible Disclosure Policy \| Zenforce (40) | 158 | Responsible disclosure policy | Why we have a responsible disclosure policy |

Legal and utility pages (`/privacy`, `/terms`, `/cookies`, `/disclaimer`, `/sitemap`) target no keyword; they have titles of 60 characters or fewer, descriptions of 140 to 160 characters, breadcrumbs and FAQ schema (except `/sitemap`). `/thank-you` is `noindex, follow` and stays out of the sitemap.

### Keeping company pages apart from existing pages

- **Pricing against cost content:** `/pricing` owns "penetration testing pricing" (engagement models). `/blog/vapt-cost-in-india` owns "VAPT cost in India" (what drives the price) and `/tools/vapt-cost-estimator` owns "VAPT cost estimator". Each links to the other two.
- **About against location pages:** `/company/about` targets "offensive security company" (who we are). "Cybersecurity company in Pune" stays with `/locations/pune` and "cybersecurity company in India" with `/in`.
- **Methodology against service pages:** `/company/methodology` explains the process and standards. Service pages target the service keyword and link here for process detail.

## Home and hub pages (Phase 8 audit)

| Page | Primary keyword | Title (chars) | Description chars | H1 | Keyword H2 |
| --- | --- | --- | --- | --- | --- |
| `/` | VAPT company in Pune | VAPT Company in Pune \| Penetration Testing \| Zenforce (53) | 159 | VAPT & Penetration Testing Company in Pune: Offensive Security, Practical Compliance | Penetration testing for everything you ship |
| `/locations` | cybersecurity locations (hub) | Locations \| Pune Head Office, India & Worldwide \| Zenforce (58) | 155 | Based in Pune. Testing for clients across India and abroad. | Indian cities we serve |
| `/blog/authors/zenforce-team` | none (author profile) | Zenforce Security Team: Author Profile \| Zenforce (49) | 160 | Zenforce Security Team | Posts by Zenforce Security Team |

The home title was shortened from 62 to 53 characters in Phase 8. "Penetration testing services" as an exact phrase stays with `/cybersecurity/penetration-testing`, so the home page doesn't compete with it. Blog tag pages (`/blog/tag/*`) are `noindex, follow` and stay out of the sitemap by design.

## Planned pages

Blog posts planned for January to March 2027 are listed with their keywords in `CONTENT_CALENDAR.md`. Add a row to the blog table above when each one is published.
