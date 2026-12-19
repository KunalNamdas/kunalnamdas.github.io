import type { Finding, SampleReport } from '@/data/sample-report'
import { commonRules, cwe, distribution, rating, versions } from './shared'

const masvs = (slug: string) => `https://mas.owasp.org/MASVS/${slug}/`

/** SAMPLE: "PulseFit — FICTIONAL", Android + iOS fitness and payments app. */
export const report: SampleReport = {
  client: 'PulseFit — FICTIONAL',
  clientShort: 'PulseFit',
  title: 'Mobile Application Penetration Test (Android & iOS)',
  reportId: 'KN-SAMPLE-2026-026',
  classification: 'SAMPLE — fictional company, for demonstration only',
  testWindow: '11–19 May 2026',
  reportDate: '22 May 2026',
  retestDate: '16 June 2026',
  versions: versions('21 May 2026', '22 May 2026', '16 Jun 2026'),
  distribution: distribution('PulseFit', [
    { role: 'Mobile Engineering Lead, PulseFit', copy: 'Full report' },
  ]),
  overallBefore: 'High',
  overallAfter: 'Low',
  summary: [
    'PulseFit asked Kunal Namdas to test its Android and iOS apps and their back-end API before adding wallet top-ups. Over seven testing days I identified 5 findings: 2 high, 2 medium and 1 low.',
    'The most serious issues were a hard-coded third-party API secret in the Android build that allowed sending push notifications to every user, and a deep link that opened authenticated wallet screens from any website. Session tokens were also stored unencrypted on Android.',
    'PulseFit fixed both high findings before the wallet launch. My retest on 16 June 2026 verified 4 findings as fixed; one low finding is risk-accepted.',
  ],
  keyRecommendations: [
    'Keep secrets out of the app; call your own back-end, which holds them.',
    'Validate every deep-link parameter and require re-authentication for sensitive screens.',
    'Store tokens in Android Keystore and iOS Keychain only.',
    'Add certificate pinning with a backup pin before launching payments.',
  ],
  scope: {
    inScope: [
      { asset: 'PulseFit Android 4.8.2 (APK)', type: 'Static and dynamic analysis on a rooted test device' },
      { asset: 'PulseFit iOS 4.8.1 (IPA)', type: 'Static and dynamic analysis on a jailbroken test device' },
      { asset: 'api.pulsefit.example/v2', type: 'Mobile back-end API' },
    ],
    outOfScope: ['App store accounts', 'Wearable firmware', 'Denial-of-service'],
    roles: ['Unauthenticated', 'Free user', 'Premium user'],
    rules: ['Test builds and test accounts provided by PulseFit.', ...commonRules],
  },
  methodology: [
    {
      name: 'OWASP MASVS v2',
      use: 'Security requirements for storage, crypto, auth, network, platform, code and resilience.',
      href: 'https://mas.owasp.org/MASVS/',
    },
    {
      name: 'OWASP MASTG',
      use: 'Test procedures for Android and iOS.',
      href: 'https://mas.owasp.org/MASTG/',
    },
    {
      name: 'OWASP API Security Top 10 (2023)',
      use: 'Back-end API used by both apps.',
      href: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/',
    },
  ],
  phases: [
    {
      name: 'Static analysis',
      days: 'Days 1–2',
      body: 'Decompilation (jadx, class-dump), secrets, manifest and entitlement review.',
    },
    {
      name: 'Dynamic analysis',
      days: 'Days 3–5',
      body: 'Frida instrumentation, storage, deep links, IPC, traffic interception.',
    },
    { name: 'API testing', days: 'Day 6', body: 'Authorisation and business logic on the mobile API.' },
    { name: 'Reporting', days: 'Day 7', body: 'QA and readout with mobile and API teams.' },
  ],
  rating,
  roadmap: [
    {
      when: 'Before wallet launch',
      title: 'Remove the big risks',
      items: [
        'F-01 Rotate the push secret; move sending server-side',
        'F-02 Validate deep links and re-authenticate',
      ],
    },
    {
      when: '0–30 days',
      title: 'Protect data on the device',
      items: ['F-03 Keystore/Keychain storage', 'F-04 Certificate pinning'],
    },
    {
      when: '31–90 days',
      title: 'Harden',
      items: ['F-05 Remove debug logs', 'MASVS checks in the release pipeline'],
    },
  ],
}

export const findings: Finding[] = [
  {
    id: 'F-01',
    title: 'Hard-coded push-notification secret lets anyone message every user',
    risk: 'high',
    cvss: {
      score: 8.8,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:L/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'high',
    },
    riskRationale:
      'Kept at High: anyone with the public APK could send convincing phishing notifications to 2 million users.',
    likelihood: 5,
    impact: 4,
    asset: 'res/values/strings.xml → push_server_key (Android 4.8.2)',
    category: 'MASVS-STORAGE / MASVS-CODE · CWE-798',
    description:
      'The Android build contains the server key for the push provider, which allows sending to all devices and topics.',
    poc: {
      steps: [
        'Decompile the APK with jadx and search for keys.',
        'Send one notification to the tester’s own device using the key.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'Tester workstation',
        lines: [
          '$ jadx -d out pulsefit-4.8.2.apk && grep -r "server_key" out/',
          'out/resources/res/values/strings.xml: <string name="push_server_key">[[AAAA…redacted]]</string>',
          '$ ./send-push.sh --topic tester-device --title "PulseFit"',
          '{"message_id": "[[…]]"}',
        ],
      },
      caption: 'The key from the public APK sends a real notification (to the tester’s device only).',
    },
    impactText:
      'Attackers could push “your wallet is locked, verify here” messages to every user, branded as PulseFit.',
    remediation: [
      'Rotate the key immediately.',
      'Send notifications only from the back-end; ship no provider secrets in apps.',
      'Add secret scanning to the build pipeline.',
    ],
    references: [
      { name: 'MASVS-STORAGE', href: masvs('05-MASVS-STORAGE') },
      { name: 'CWE-798: Use of Hard-coded Credentials', href: cwe(798) },
    ],
    retest: { status: 'Fixed', note: 'Key rotated; sending moved server-side; secret scanning in CI.' },
  },
  {
    id: 'F-02',
    title: 'Deep link opens authenticated wallet screens with attacker-chosen parameters',
    risk: 'high',
    cvss: {
      score: 6.9,
      vector: 'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale:
      'Raised from Medium to High: one tap on a link pre-fills a wallet transfer to an attacker, and wallet top-ups launch next month.',
    likelihood: 3,
    impact: 5,
    asset: 'pulsefit://wallet/transfer?to=&amount=',
    category: 'MASVS-PLATFORM · CWE-939',
    description:
      'The deep link handler pre-fills the transfer screen from URL parameters and a stored session; the confirm button is the only remaining step.',
    poc: {
      steps: [
        'Host a page with a link to pulsefit://wallet/transfer?to=[tester]&amount=499.',
        'Tap it on the test device: the transfer screen opens pre-filled.',
      ],
      mockup: {
        kind: 'browser',
        url: 'pulsefit://wallet/transfer?to=[[tester-wallet]]&amount=499',
        heading: 'Send money',
        lines: ['To: [[tester-wallet]]', 'Amount: INR 499.00', 'Note: “Gym membership refund”'],
        alert: 'Confirm transfer?',
      },
      caption: 'A website pre-fills a wallet transfer inside the app.',
    },
    impactText: 'Social-engineering users into confirming transfers becomes trivial.',
    remediation: [
      'Never pre-fill payment screens from deep links.',
      'Require biometric or PIN re-authentication on transfers.',
      'Use verified App Links / Universal Links only.',
    ],
    references: [
      { name: 'MASVS-PLATFORM', href: masvs('09-MASVS-PLATFORM') },
      { name: 'CWE-939: Improper Authorization in Handler for Custom URL Scheme', href: cwe(939) },
    ],
    retest: {
      status: 'Fixed',
      note: 'Deep links open the wallet home only; transfers need biometric confirmation.',
    },
  },
  {
    id: 'F-03',
    title: 'Session tokens stored in plain SharedPreferences on Android',
    risk: 'medium',
    cvss: {
      score: 5.1,
      vector: 'CVSS:4.0/AV:P/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale: 'Kept at Medium: needs device access or a backup, but tokens are valid for 90 days.',
    likelihood: 2,
    impact: 4,
    asset: '/data/data/com.pulsefit.app/shared_prefs/auth.xml',
    category: 'MASVS-STORAGE · CWE-312',
    description: 'Access and refresh tokens are written in clear text, and allowBackup is true.',
    poc: {
      steps: [
        'Run adb backup on a non-rooted device.',
        'Extract auth.xml and replay the refresh token from another device.',
      ],
      mockup: {
        kind: 'terminal',
        title: 'adb shell',
        lines: ['$ cat shared_prefs/auth.xml', '<string name="refresh_token">[[eyJhbGciOi…]]</string>'],
      },
      caption: 'Refresh token in clear text.',
    },
    impactText: 'A lost phone or a malicious backup tool gives a 90-day account takeover.',
    remediation: [
      'Store tokens with Android Keystore (EncryptedSharedPreferences).',
      'Set allowBackup=false; shorten refresh token lifetime.',
    ],
    references: [{ name: 'CWE-312: Cleartext Storage of Sensitive Information', href: cwe(312) }],
    retest: { status: 'Fixed', note: 'EncryptedSharedPreferences; backups disabled; 14-day refresh tokens.' },
  },
  {
    id: 'F-04',
    title: 'No certificate pinning on payment API calls',
    risk: 'medium',
    cvss: {
      score: 2.1,
      vector: 'CVSS:4.0/AV:A/AC:H/AT:P/PR:N/UI:P/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N',
      severity: 'low',
    },
    riskRationale:
      'Raised from Low to Medium: wallet top-ups make interception on hostile networks more valuable.',
    likelihood: 2,
    impact: 4,
    asset: 'api.pulsefit.example/v2/wallet/*',
    category: 'MASVS-NETWORK · CWE-295',
    description:
      'The apps trust any certificate in the device trust store, so a user-installed CA can read wallet traffic.',
    poc: {
      steps: ['Install a test CA on the device.', 'Intercept wallet API calls with a proxy.'],
      mockup: {
        kind: 'http',
        request:
          'POST /v2/wallet/topup HTTP/1.1\nHost: api.pulsefit.example\nAuthorization: Bearer [[…]]\n\n{ "amount": 1000, "upiVpa": "[[test@upi]]" }',
        response: 'HTTP/1.1 200 OK\n\n{ "status": "pending" }',
      },
      caption: 'Wallet traffic readable through a user-installed CA.',
    },
    impactText: 'On compromised or managed devices, payment details and tokens can be read and altered.',
    remediation: ['Pin the API’s public key with a backup pin; fail closed on payment endpoints.'],
    references: [{ name: 'MASVS-NETWORK', href: masvs('07-MASVS-NETWORK') }],
    retest: { status: 'Fixed', note: 'Public-key pinning with backup pin on both platforms.' },
  },
  {
    id: 'F-05',
    title: 'Debug logs print user email and step data',
    risk: 'low',
    cvss: {
      score: 4.8,
      vector: 'CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N',
      severity: 'medium',
    },
    riskRationale: 'Lowered from Medium to Low: only readable with device access or support tooling.',
    likelihood: 2,
    impact: 1,
    asset: 'Logcat / iOS unified log (release builds)',
    category: 'MASVS-STORAGE · CWE-532',
    description: 'Release builds log the user’s email and health metrics.',
    poc: {
      steps: ['Run adb logcat while using the app.'],
      mockup: {
        kind: 'terminal',
        title: 'adb logcat',
        lines: [
          '$ adb logcat | grep PulseFit',
          'D/PulseFit: sync user=[[user@example.com]] steps=8412 hr=[[72]]',
        ],
      },
      caption: 'Personal data in release logs.',
    },
    impactText:
      'Other apps with log access on old Android versions, or support tools, could collect personal data.',
    remediation: ['Strip debug logging from release builds with R8/ProGuard rules and compile flags.'],
    references: [{ name: 'CWE-532: Insertion of Sensitive Information into Log File', href: cwe(532) }],
    retest: { status: 'Risk accepted', note: 'iOS fixed; Android fix ships with the next major release.' },
  },
]
