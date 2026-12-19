import type { Finding, SampleReport } from '@/data/sample-report'
import { attack, commonRules, cwe, distribution, rating, versions } from './shared'

/** SAMPLE: "Skyward Analytics — FICTIONAL", AWS cloud penetration test. */
export const report: SampleReport = {
  client: 'Skyward Analytics — FICTIONAL',
  clientShort: 'Skyward Analytics',
  title: 'AWS Cloud Penetration Test & Configuration Review',
  reportId: 'KN-SAMPLE-2026-024',
  classification: 'SAMPLE — fictional company, for demonstration only',
  testWindow: '6–15 July 2026',
  reportDate: '20 July 2026',
  retestDate: '12 August 2026',
  versions: versions('18 Jul 2026', '20 Jul 2026', '12 Aug 2026'),
  distribution: distribution('Skyward Analytics', [
    { role: 'Head of Platform, Skyward Analytics', copy: 'Full report' },
  ]),
  overallBefore: 'Critical',
  overallAfter: 'Low',
  summary: [
    'Skyward Analytics asked Kunal Namdas to test its AWS production organisation (4 accounts) before a SOC 2 Type II audit. I combined an authenticated configuration review with attack-path testing from three starting points: the internet, a leaked developer key and a compromised container. I identified 5 findings: 1 critical, 2 high, 1 medium and 1 low.',
    'The critical path started with an SSRF in the reporting service, reached instance credentials through IMDSv1, and ended with read access to every customer’s data lake bucket. A CI role that any GitHub branch could assume, and an S3 bucket of database snapshots shared publicly, were the two high-risk issues.',
    'Skyward fixed all critical and high findings within 14 days. My retest on 12 August 2026 verified 4 as fixed; one low finding is risk-accepted.',
  ],
  keyRecommendations: [
    'Enforce IMDSv2 across the organisation with an SCP.',
    'Scope every IAM role to least privilege and one data domain.',
    'Pin GitHub OIDC trust to specific repositories and branches.',
    'Turn on S3 Block Public Access at the organisation level.',
  ],
  scope: {
    inScope: [
      {
        asset: 'AWS Organization (4 accounts)',
        type: 'prod, staging, data, security — read-only audit role + attack-path tests',
      },
      { asset: 'reports.skyward.example', type: 'Reporting service on ECS Fargate' },
      { asset: 'EKS cluster “analytics-prod”', type: 'Kubernetes workloads and IRSA roles' },
      { asset: 'GitHub Actions → AWS', type: 'OIDC federation for CI/CD' },
    ],
    outOfScope: [
      'AWS-managed service internals',
      'Denial-of-service',
      'Other tenants on shared AWS infrastructure',
    ],
    roles: [
      'Internet attacker',
      'Leaked developer access key (provided)',
      'Compromised application container',
    ],
    rules: [
      'Testing followed the AWS customer penetration testing policy.',
      'Data access proven with one marked test object per bucket.',
      ...commonRules,
    ],
  },
  methodology: [
    {
      name: 'CIS AWS Foundations Benchmark v3',
      use: 'Configuration baseline across IAM, logging, monitoring and networking.',
      href: 'https://www.cisecurity.org/benchmark/amazon_web_services',
    },
    {
      name: 'AWS Well-Architected Security Pillar',
      use: 'Design-level recommendations.',
      href: 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html',
    },
    {
      name: 'MITRE ATT&CK Cloud Matrix',
      use: 'Attack paths and detections mapped to cloud techniques.',
      href: 'https://attack.mitre.org/matrices/enterprise/cloud/',
    },
    {
      name: 'OWASP Kubernetes Top 10',
      use: 'EKS workload and RBAC checks.',
      href: 'https://owasp.org/www-project-kubernetes-top-ten/',
    },
  ],
  phases: [
    {
      name: 'Config review',
      days: 'Days 1–3',
      body: 'Prowler and ScoutSuite baseline, IAM graph with PMapper, manual review of every finding.',
    },
    {
      name: 'External attack',
      days: 'Days 4–5',
      body: 'Public endpoints, SSRF, exposed storage and secrets.',
    },
    {
      name: 'Assumed breach',
      days: 'Days 6–8',
      body: 'Privilege escalation from a developer key and from a container.',
    },
    {
      name: 'Reporting',
      days: 'Days 9–10',
      body: 'Attack-path diagrams, QA, readout with the platform team.',
    },
  ],
  rating,
  roadmap: [
    {
      when: '0–3 days',
      title: 'Close the data path',
      items: ['F-01 Fix SSRF and enforce IMDSv2', 'F-03 Remove public snapshot access'],
    },
    {
      when: '4–30 days',
      title: 'Tighten identity',
      items: ['F-02 Pin OIDC trust to repo and branch', 'F-04 Split the data-lake role per domain'],
    },
    {
      when: '31–90 days',
      title: 'Prove it for SOC 2',
      items: ['F-05 CloudTrail data events', 'Org-wide SCP guardrails', 'Monthly IAM access review'],
    },
  ],
}

export const findings: Finding[] = [
  {
    id: 'F-01',
    title: 'SSRF to IMDSv1 exposes instance credentials with access to every customer bucket',
    risk: 'critical',
    cvss: {
      score: 9.9,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:N/SC:H/SI:H/SA:N',
      severity: 'critical',
    },
    riskRationale: 'Kept at Critical: unauthenticated, from the internet, to all customer data.',
    likelihood: 5,
    impact: 5,
    asset: 'POST reports.skyward.example/api/render (chart image URL) → role sky-reporting-prod',
    category: 'SSRF · CWE-918 · ATT&CK T1552.005',
    description:
      'The report renderer fetches any URL given as a chart image. The task runs on EC2-backed capacity with IMDSv1 allowed, and its role has s3:GetObject on arn:aws:s3:::skyward-lake-*.',
    poc: {
      steps: [
        'Submit a chart URL pointing at the instance metadata service.',
        'Read temporary credentials from the rendered error output.',
        'Use them to list customer buckets and read one marked test object.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'Tester workstation',
        lines: [
          '$ curl -s reports.skyward.example/api/render -d \'{"img":"http://169.254.169.254/latest/meta-data/iam/security-credentials/sky-reporting-prod"}\'',
          '{"error":"not an image","body":"{ \\"AccessKeyId\\": \\"ASIA[[XXXXXXXX]]\\", \\"SecretAccessKey\\": \\"[[…]]\\" }"}',
          '$ aws s3 ls | grep skyward-lake | wc -l',
          '412',
          '$ aws s3 cp s3://skyward-lake-[[cust-0007]]/kn-test-marker.txt -',
          'KN-PENTEST-MARKER-2026',
        ],
      },
      caption: 'From a URL parameter to customer data lake buckets.',
    },
    impactText:
      'An anonymous attacker could read analytics data for all 412 customers, ending Skyward’s SOC 2 audit and most customer contracts.',
    remediation: [
      'Validate and allowlist image hosts; block link-local and private ranges after DNS resolution.',
      'Enforce IMDSv2 (HttpTokens=required) with an SCP; move to Fargate task roles.',
      'Scope the reporting role to the one bucket prefix it needs.',
    ],
    references: [
      { name: 'CWE-918: Server-Side Request Forgery', href: cwe(918) },
      { name: 'ATT&CK T1552.005 Cloud Instance Metadata API', href: attack('T1552.005') },
    ],
    retest: { status: 'Fixed', note: 'URL allowlist, IMDSv2 SCP and per-prefix role in place.' },
  },
  {
    id: 'F-02',
    title: 'GitHub OIDC trust allows any branch to assume the production deploy role',
    risk: 'high',
    cvss: {
      score: 8.6,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale:
      'Kept at High: needs push access to any repo in the GitHub org, which 60 contractors have.',
    likelihood: 3,
    impact: 5,
    asset: 'IAM role gha-deploy-prod (trust policy)',
    category: 'Overly permissive federation · CWE-284 · ATT&CK T1078.004',
    description:
      'The trust condition checks only the GitHub organisation, not the repository or branch, and the role has AdministratorAccess.',
    poc: {
      steps: [
        'In a scratch repository, add a workflow that requests the role.',
        'The workflow receives production admin credentials.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'GitHub Actions log · scratch repo',
        lines: [
          '$ aws sts get-caller-identity',
          '"Arn": "arn:aws:sts::[[1234XXXX]]:assumed-role/gha-deploy-prod/GitHubActions"',
        ],
      },
      caption: 'Any repository in the organisation becomes a production admin.',
    },
    impactText: 'A contractor, or a stolen contributor token, could take over production.',
    remediation: [
      'Pin the trust condition to repo:skyward/platform:ref:refs/heads/main and environment.',
      'Replace AdministratorAccess with a deploy-only policy.',
    ],
    references: [
      {
        name: 'GitHub: Configuring OpenID Connect in AWS',
        href: 'https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services',
      },
    ],
    retest: { status: 'Fixed', note: 'Trust pinned to repository, branch and environment; policy reduced.' },
  },
  {
    id: 'F-03',
    title: 'Database snapshot bucket readable by anyone',
    risk: 'high',
    cvss: {
      score: 8.7,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale:
      'Kept at High: snapshots were 3 months old and contained hashed passwords, not raw analytics data.',
    likelihood: 4,
    impact: 4,
    asset: 's3://skyward-db-exports-legacy',
    category: 'Public storage · CWE-732 · ATT&CK T1530',
    description:
      'A legacy bucket policy grants s3:GetObject to "*". Block Public Access is off for the data account.',
    poc: {
      steps: ['List the bucket anonymously.', 'Download the object manifest only (no snapshot data).'],
      mockup: {
        kind: 'terminal',
        title: 'Tester workstation (no credentials)',
        lines: [
          '$ aws s3 ls s3://skyward-db-exports-legacy --no-sign-request',
          '2026-04-02  [[3.1 GB]]  users-[[2026-04]].sql.gz',
        ],
      },
      caption: 'Anonymous listing of database exports.',
    },
    impactText: 'User emails and password hashes for the customer portal could be downloaded by anyone.',
    remediation: [
      'Delete the bucket or remove the public statement.',
      'Enable S3 Block Public Access at the organisation level.',
      'Force password reset for affected users.',
    ],
    references: [{ name: 'ATT&CK T1530 Data from Cloud Storage', href: attack('T1530') }],
    retest: { status: 'Fixed', note: 'Bucket deleted; org-level Block Public Access on; passwords reset.' },
  },
  {
    id: 'F-04',
    title: 'Pods can assume a data-lake role shared by all services',
    risk: 'medium',
    cvss: {
      score: 6.0,
      vector: 'CVSS:4.0/AV:N/AC:H/AT:P/PR:L/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale: 'Kept at Medium: requires a compromised pod first.',
    likelihood: 2,
    impact: 4,
    asset: 'EKS service account default/analytics → IRSA role analytics-shared',
    category: 'Excessive privilege · CWE-250 · OWASP K8s K03',
    description:
      'Eleven workloads share one service account and role with read/write on all data-lake prefixes.',
    poc: {
      steps: [
        'From a test pod, read the projected token.',
        'Assume the shared role and write a marker to another team’s prefix.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'kubectl exec · test pod',
        lines: [
          '$ aws sts get-caller-identity --query Arn',
          '"…assumed-role/analytics-shared/…"',
          '$ aws s3 cp marker.txt s3://skyward-lake-[[billing]]/kn-test/',
          'upload: ./marker.txt',
        ],
      },
      caption: 'One compromised workload reaches every data domain.',
    },
    impactText: 'A single vulnerable container could read or tamper with any team’s data.',
    remediation: ['One service account and one IAM role per workload, scoped to its prefix.'],
    references: [
      { name: 'OWASP Kubernetes Top 10', href: 'https://owasp.org/www-project-kubernetes-top-ten/' },
    ],
    retest: { status: 'Fixed', note: 'Per-workload roles deployed.' },
  },
  {
    id: 'F-05',
    title: 'CloudTrail S3 data events disabled for data-lake buckets',
    risk: 'low',
    cvss: { score: 0, vector: 'Not scored (detection gap)', severity: 'info' },
    riskRationale: 'Rated Low: no direct exploit, but the F-01 data access would have left no audit trail.',
    likelihood: 3,
    impact: 2,
    asset: 'Organization trail “org-main”',
    category: 'Logging gap · CIS AWS 3.8 · CWE-778',
    description: 'Management events are logged; object-level reads and writes are not.',
    poc: {
      steps: [
        'Compare trail event selectors with the bucket list.',
        'Confirm the F-01 test read did not appear in CloudTrail Lake.',
      ],
      mockup: {
        kind: 'table',
        title: 'CloudTrail event selectors',
        columns: ['Selector', 'Read', 'Write', 'Data events'],
        rows: [['org-main', 'All', 'All', 'none']],
        highlightRow: 0,
      },
      caption: 'No object-level logging.',
    },
    impactText: 'Skyward could not tell customers whose data was accessed during an incident.',
    remediation: [
      'Enable S3 data events for buckets holding customer data, with cost-based sampling if needed.',
    ],
    references: [{ name: 'CWE-778: Insufficient Logging', href: cwe(778) }],
    retest: {
      status: 'Risk accepted',
      note: 'Enabled for the 40 largest customers; rest accepted until budget review in Q1.',
    },
  },
]
