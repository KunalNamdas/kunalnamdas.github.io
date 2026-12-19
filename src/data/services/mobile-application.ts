import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const mobileApplication: ServiceContent = {
  path: '/cybersecurity/penetration-testing/mobile-application',
  keyword: 'mobile app penetration testing',
  serviceType: 'Mobile application penetration testing',
  category: 'Penetration testing',
  shortName: 'Mobile app pentest',
  crumbs: [
    { name: 'Services', path: '/cybersecurity' },
    { name: 'Penetration testing', path: '/cybersecurity/penetration-testing' },
    { name: 'Mobile application', path: '/cybersecurity/penetration-testing/mobile-application' },
  ],
  meta: {
    title: 'Mobile App Penetration Testing for Android & iOS',
    description:
      'Mobile app penetration testing for Android and iOS, mapped to OWASP MASVS: storage, crypto, auth, network and the APIs behind the app. Get a fixed quote today.',
  },
  ctaLabel: 'Get your mobile app pentest quote',
  contactService: 'Mobile app pentest',

  hero: {
    eyebrow: 'Mobile app penetration testing · Android & iOS',
    title: 'Mobile app penetration testing for Android and iOS',
    highlight: 'Android and iOS',
    intro:
      'Your mobile app runs on devices you do not control, in the hands of anyone who downloads it. My mobile app penetration testing assumes the attacker has the app, a rooted or jailbroken phone and plenty of time. I test what the app stores, how it talks to your servers, what can be bypassed on the device and, most importantly, the APIs behind it, with every finding mapped to OWASP MASVS.',
    facts: [
      { label: 'Typical duration', value: '5–10 days per platform' },
      { label: 'Standard', value: 'OWASP MASVS · MASTG' },
      { label: 'Platforms', value: 'Android · iOS · hybrid' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'mobile',
    illustrationAlt:
      'Mobile app penetration testing illustration: a phone with a hardcoded API key found in decompiled code and traffic routed through an intercepting proxy',
  },

  overview: {
    title: 'What mobile app penetration testing covers',
    body: [
      'A mobile application penetration test examines your Android and iOS apps the way an attacker would: from the installation package outwards. I decompile and analyse the binary, run the app on instrumented devices, intercept its network traffic and attack the back-end APIs it depends on.',
      'Mobile apps fail in ways web apps do not. Sensitive data ends up in local databases, shared preferences, screenshots and system logs. API keys and secrets are compiled into the binary, where anyone with a decompiler can read them. Root and jailbreak detection, certificate pinning and biometric checks run on a device the attacker controls, so they can usually be bypassed with dynamic instrumentation.',
      'None of that matters as much as the server. The app is a client; your data lives behind its APIs. A large share of serious mobile findings are really API authorisation flaws that become visible once traffic is intercepted. That is why every mobile engagement includes testing of the endpoints the app calls, not just the app itself.',
      'I test release builds as your users receive them, plus debug builds where they speed up analysis. Hybrid and cross-platform apps built with React Native, Flutter, Ionic or Kotlin Multiplatform get platform-specific techniques, because each framework packages logic and secrets differently.',
    ],
    glance: [
      { label: 'Best for', value: 'Fintech, banking, health, e-commerce and super-apps' },
      { label: 'Builds', value: 'Release APK/AAB and IPA; debug builds optional' },
      { label: 'Devices', value: 'Rooted Android and jailbroken iOS test devices' },
      { label: 'Frameworks', value: 'Native, React Native, Flutter, Ionic, KMP' },
      { label: 'Includes', value: 'Back-end API testing for the endpoints the app uses' },
    ],
  },

  scenarios: [
    {
      title: 'Secrets in the APK',
      setup: 'An Android app that talks to a payments API.',
      steps: [
        'Decompile the APK',
        'Find a hard-coded API key and an internal endpoint',
        "Call the endpoint directly, outside the app's checks",
      ],
      impact: 'Backend functions exposed to anyone who downloads the app.',
      ids: ['MASVS-STORAGE', 'MASVS-CODE'],
    },
    {
      title: 'Bypassing the client-side PIN',
      setup: 'A wallet app that checks the PIN on the device.',
      steps: [
        'Hook the PIN check with Frida',
        'Force it to return success',
        'Transfer funds from a test account without the PIN',
      ],
      impact: 'Security that lives only in the app can be switched off.',
      ids: ['MASVS-AUTH', 'MASVS-RESILIENCE'],
    },
    {
      title: 'Session token in the logs',
      setup: 'An iOS app with verbose logging left on.',
      steps: [
        'Install the app on a test device',
        'Read the system log over USB',
        'Find a long-lived session token and replay it',
      ],
      impact: 'Anyone with brief access to a device can take over the account.',
      ids: ['MASVS-STORAGE', 'MASVS-AUTH'],
    },
  ],

  risks: {
    title: 'The phone is hostile territory',
    intro:
      'Once your app is installed, the attacker owns the environment it runs in. These are the risks that matter most to the business.',
    items: [
      {
        title: 'Secrets in the binary',
        body: 'Payment, analytics and cloud keys hardcoded in the app can be extracted in minutes and abused to rack up costs or access back-end services.',
      },
      {
        title: 'Local data leakage',
        body: 'Tokens, personal data and transaction history in unencrypted storage, backups or logs are exposed on lost, shared or compromised devices.',
      },
      {
        title: 'Client-side control bypass',
        body: 'Root detection, pinning, PIN screens and feature flags enforced only in the app can be switched off, enabling fraud and API abuse.',
      },
      {
        title: 'API exposure',
        body: 'Traffic interception reveals the full API surface, including endpoints the UI hides, and the authorisation flaws behind them.',
      },
      {
        title: 'App impersonation and fraud',
        body: 'Repackaged apps, overlay attacks and automation scripts target banking, wallet and rewards features.',
      },
      {
        title: 'Store and regulatory expectations',
        body: 'RBI guidance for digital payments, DPDP obligations and enterprise customers expect mobile channels to be independently tested.',
      },
    ],
  },

  checklist: {
    title: 'What I test in a mobile app',
    intro:
      'Coverage follows OWASP MASVS v2 control groups, tested with the techniques in the Mobile Application Security Testing Guide (MASTG).',
    groups: [
      {
        title: 'Storage (MASVS-STORAGE)',
        items: [
          'Shared preferences, plists, SQLite and Realm databases',
          'Keychain and Keystore usage',
          'Data in backups, caches, logs and clipboard',
          'Screenshots and app-switcher snapshots of sensitive screens',
          'Data left after logout and uninstall',
        ],
      },
      {
        title: 'Cryptography (MASVS-CRYPTO)',
        items: [
          'Hardcoded keys and secrets in code and resources',
          'Weak or custom cryptographic algorithms',
          'Key generation, storage and rotation',
          'Random number generation for tokens and OTPs',
          'Misuse of encoding as encryption',
        ],
      },
      {
        title: 'Authentication (MASVS-AUTH)',
        items: [
          'Biometric authentication implementation and bypass',
          'Session and refresh-token handling on device',
          'Local PIN and pattern lock enforcement',
          'Step-up authentication for high-risk actions',
          'Device binding and SIM-binding logic',
        ],
      },
      {
        title: 'Network (MASVS-NETWORK)',
        items: [
          'TLS configuration and certificate validation',
          'Certificate pinning implementation and bypass',
          'Cleartext traffic and insecure fallbacks',
          'Sensitive data in URLs and headers',
          'WebSocket and push-notification payloads',
        ],
      },
      {
        title: 'Platform (MASVS-PLATFORM)',
        items: [
          'Exported activities, services, receivers and content providers',
          'Deep links, universal links and intent handling',
          'WebView configuration and JavaScript bridges',
          'Custom URL schemes and app-to-app communication',
          'Permissions requested versus used',
        ],
      },
      {
        title: 'Code & resilience (MASVS-CODE / RESILIENCE)',
        items: [
          'Outdated and vulnerable third-party SDKs',
          'Debug flags, logging and test endpoints in release builds',
          'Root / jailbreak, emulator and debugger detection',
          'Tamper and repackaging detection',
          'Obfuscation of sensitive logic',
        ],
      },
      {
        title: 'Back-end APIs',
        items: [
          'Authorisation on every endpoint the app calls (BOLA, BFLA)',
          'Hidden endpoints exposed by traffic and binary analysis',
          'Server-side enforcement of client-side limits',
          'OTP, login and device-registration abuse',
          'Injection and business-logic flaws',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I test a mobile application',
    intro:
      'Static analysis tells me what the app contains. Dynamic analysis tells me what it does. API testing tells me what an attacker can reach.',
    steps: [
      {
        title: 'Scoping and builds',
        body: 'I agree platforms, versions and features in scope, receive builds and test accounts, and identify the back-end APIs involved.',
      },
      {
        title: 'Static analysis',
        body: 'The APK, AAB or IPA is decompiled and reviewed for secrets, insecure configuration, exported components, vulnerable libraries and sensitive logic.',
      },
      {
        title: 'Dynamic analysis',
        body: 'I run the app on instrumented rooted and jailbroken devices, hook functions at runtime and inspect everything it writes to storage and logs.',
      },
      {
        title: 'Network interception',
        body: 'Traffic is routed through my proxy, with pinning bypassed if needed, to map every API call and its data.',
      },
      {
        title: 'Control bypass',
        body: 'Root detection, pinning, biometric and PIN checks are tested to show what a determined attacker can switch off, and whether the server notices.',
      },
      {
        title: 'API exploitation',
        body: 'The endpoints discovered are tested for authorisation, authentication and logic flaws across roles and accounts.',
      },
      {
        title: 'Report, readout and retest',
        body: 'Findings mapped to MASVS, a walkthrough with your mobile and back-end teams, and a retest of all fixes.',
      },
    ],
    standards: [
      {
        name: 'OWASP MASVS v2',
        note: 'Control groups every finding is mapped to.',
        href: 'https://mas.owasp.org/MASVS/',
      },
      {
        name: 'OWASP MASTG',
        note: 'Test techniques for Android and iOS.',
        href: 'https://mas.owasp.org/MASTG/',
      },
      {
        name: 'OWASP API Security Top 10 (2023)',
        note: 'For the back-end endpoints the app calls.',
        href: 'https://owasp.org/API-Security/',
      },
      {
        name: 'CVSS v4.0',
        note: 'Severity scoring, adjusted with business impact.',
        href: 'https://www.first.org/cvss/v4-0/',
      },
    ],
  },

  tools: {
    intro:
      'Mobile testing relies on instrumentation. These are the core tools; custom Frida scripts do much of the specific work.',
    items: [
      { name: 'MobSF', use: 'Automated static and dynamic first pass' },
      { name: 'jadx / apktool', use: 'Android decompilation and resource analysis' },
      { name: 'Ghidra', use: 'Native library and iOS binary analysis' },
      { name: 'Frida', use: 'Runtime hooking and control bypass' },
      { name: 'objection', use: 'Runtime exploration built on Frida' },
      { name: 'Burp Suite Professional', use: 'Traffic interception and API testing' },
      { name: 'adb / idb tooling', use: 'Device interaction and file-system inspection' },
      { name: 'Drozer-style IPC testing', use: 'Exported component and intent abuse' },
    ],
  },

  deliverables: {
    title: 'One report for your mobile and back-end teams',
    intro:
      'Mobile findings often need fixes in two places. The report says clearly which team owns each fix.',
    items: [
      {
        title: 'Executive summary',
        body: 'Risk overview per platform and the issues that matter most to fraud, privacy and compliance.',
      },
      {
        title: 'MASVS mapping',
        body: 'Every finding mapped to the relevant MASVS control, with a coverage table per platform.',
      },
      {
        title: 'Detailed findings',
        body: 'Evidence from decompiled code, device file system and intercepted traffic, plus step-by-step reproduction.',
      },
      {
        title: 'Owner-tagged remediation',
        body: 'Fixes tagged for Android, iOS or back end, with platform-specific code guidance.',
      },
      {
        title: 'Retest report and letter',
        body: 'Updated status after fixes, suitable for customers, partners and auditors.',
      },
    ],
    mockup: {
      kind: 'findings',
      project: 'wallet-app v4.2 (Android + iOS)',
      findings: [
        {
          id: 'MOB-01',
          title: 'Payout endpoint lacks ownership check (BOLA)',
          severity: 'critical',
          status: 'Fixed',
        },
        {
          id: 'MOB-02',
          title: 'Payment gateway secret key in APK resources',
          severity: 'high',
          status: 'Fixed',
        },
        {
          id: 'MOB-03',
          title: 'Refresh token stored in plain SharedPreferences',
          severity: 'high',
          status: 'Retest',
        },
        {
          id: 'MOB-04',
          title: 'Biometric check bypassable via runtime hook',
          severity: 'medium',
          status: 'Open',
        },
        {
          id: 'MOB-05',
          title: 'Account balance visible in app-switcher snapshot',
          severity: 'low',
          status: 'Fixed',
        },
      ],
    },
    mockupCaption:
      'Example findings dashboard for a fictional wallet app across Android and iOS, with retest status.',
  },

  timeline: {
    title: 'A typical mobile engagement',
    intro: 'For one app on both platforms with a shared back end. Single-platform tests are shorter.',
    phases: [
      {
        when: 'Day 0–2',
        title: 'Builds and access',
        body: 'Release and debug builds, test accounts, API environment and scope sign-off.',
      },
      {
        when: 'Day 3–6',
        title: 'Static and dynamic',
        body: 'Binary analysis, device testing, storage and control-bypass checks per platform.',
      },
      {
        when: 'Day 7–10',
        title: 'API testing',
        body: 'Intercepted endpoints attacked for authorisation and logic flaws.',
      },
      {
        when: 'Day 11–12',
        title: 'Report and readout',
        body: 'Report and joint walkthrough with mobile and back-end engineers.',
      },
      {
        when: 'Within 60 days',
        title: 'Retest',
        body: 'New builds and API fixes verified; updated report and letter.',
      },
    ],
  },

  engagement: {
    intro: 'Mobile apps ship often. Match testing to your release train.',
    models: [
      {
        name: 'One-time mobile pentest',
        bestFor: 'New apps and major redesigns',
        body: 'Full coverage of the current release on both platforms, with API testing, report and retest.',
      },
      {
        name: 'Release-gated testing',
        bestFor: 'Apps with frequent store releases',
        body: 'Focused tests on changed features before major releases, with a full test once a year.',
      },
      {
        name: 'Annual programme',
        bestFor: 'Banks, wallets and regulated apps',
        body: 'Scheduled full and incremental tests across apps, priority scheduling and a standing channel with your testers.',
      },
    ],
  },

  compliance: {
    intro:
      'Independent mobile testing is increasingly expected by regulators, partners and app-store review of high-risk categories.',
    items: [
      {
        name: 'RBI cybersecurity',
        how: 'Assurance over mobile banking and payment channels for regulated entities and their technology partners.',
      },
      { name: 'PCI DSS v4.0', how: 'Testing of mobile payment flows that touch cardholder data.' },
      {
        name: 'DPDP Act 2023',
        how: 'Evidence that personal data on devices and in transit is reasonably protected.',
      },
      {
        name: 'ISO 27001:2022',
        how: 'Supports Annex A 8.8, 8.26 and 8.29 for application security and testing.',
      },
      {
        name: 'HIPAA',
        how: 'For health apps handling PHI of US patients, supports the Security Rule’s evaluation requirement.',
      },
      { name: 'SOC 2', how: 'Evidence for vulnerability management criteria where the app is in scope.' },
    ],
  },

  caseStudy: cases.lendingBola,

  faqs: [
    {
      question: 'Do you test Android and iOS separately?',
      answer:
        'Yes. Each platform stores data, handles permissions and enforces security differently, so each gets its own analysis. The back-end APIs are shared, so I test them once and reference the findings in both platform sections.',
    },
    {
      question: 'Do you need source code?',
      answer:
        'No. I test the compiled app as attackers would. Source code is optional and can speed up review of complex logic. If you want a full code review, see my secure code review service.',
    },
    {
      question: 'Can you bypass certificate pinning and root detection?',
      answer:
        'Usually, yes, with runtime instrumentation. The point is not that these controls are useless, but that they slow attackers down rather than stop them. Your server must still enforce every important rule.',
    },
    {
      question: 'Do you test apps built with Flutter or React Native?',
      answer:
        'Yes. Cross-platform frameworks package logic differently, for example in a JavaScript bundle or a compiled Dart snapshot, and I use framework-specific techniques to analyse them.',
    },
    {
      question: 'Do we need to publish the app to the store first?',
      answer:
        'No. I can test pre-release builds distributed through TestFlight, Firebase App Distribution or a direct APK. Testing before release is the best time to catch issues.',
    },
    {
      question: 'Are the back-end APIs included?',
      answer:
        'Yes. Every mobile pentest includes the endpoints the app calls in scope, because that is where the data lives. Separate public or partner APIs can be added as an API pentest.',
    },
    {
      question: 'How long does a mobile app pentest take?',
      answer:
        'Typically 5 to 10 testing days per platform, depending on features, roles and the size of the API surface. I confirm a fixed estimate after a short scoping call.',
    },
  ],

  related: {
    services: [
      '/cybersecurity/penetration-testing/api',
      '/cybersecurity/penetration-testing/web-application',
      '/cybersecurity/secure-code-review',
      '/cybersecurity/vapt',
    ],
    posts: [posts.apiChecklist, posts.whatIsVapt, posts.owaspLlm],
  },

  cta: {
    title: 'See your app the way an',
    highlight: 'attacker',
    suffix: ' sees it.',
    description:
      'Tell me which platforms, builds and features are in scope. You get a scoped plan and a fixed quote, usually within 24 hours.',
  },
}
