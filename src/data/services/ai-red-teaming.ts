import type { ServiceContent } from './types'
import { cases, posts } from '../link-index'

export const aiRedTeaming: ServiceContent = {
  path: '/ai-security/ai-red-teaming',
  keyword: 'AI red teaming',
  serviceType: 'AI red teaming',
  category: 'AI security',
  shortName: 'AI red teaming',
  crumbs: [
    { name: 'AI security', path: '/ai-security' },
    { name: 'AI red teaming', path: '/ai-security/ai-red-teaming' },
  ],
  meta: {
    title: 'AI Red Teaming Services: Jailbreaks & Guardrails',
    description:
      'AI red teaming that stress-tests your guardrails: jailbreaks, multi-turn manipulation and harmful output, with measured attack success rates. Get a quote.',
  },
  ctaLabel: 'Plan your AI red team',
  contactService: 'AI / LLM security testing',

  hero: {
    eyebrow: 'AI red teaming · guardrails, jailbreaks and harmful output',
    title: 'AI red teaming that finds where your guardrails give way',
    highlight: 'guardrails give way',
    intro:
      'AI red teaming is adversarial testing of how an AI system behaves under pressure. I try to make your assistant break its own rules: produce harmful or off-brand content, abandon its persona, give dangerous advice or ignore safety policies, using jailbreaks, role-play, multi-turn manipulation and obfuscation. You get measured attack success rates, the transcripts behind them and practical ways to harden your guardrails.',
    facts: [
      { label: 'Typical duration', value: '5–15 testing days' },
      { label: 'Focus', value: 'Behaviour, safety, policy' },
      { label: 'Measured as', value: 'Attack success rate' },
      { label: 'Retest', value: 'Included' },
    ],
    illustration: 'ai-red-team',
    illustrationAlt:
      'AI red teaming illustration: several adversarial prompt arrows striking a guardrail shield in front of a model, with one breaking through',
  },

  overview: {
    title: 'What AI red teaming is, and how it differs from an LLM pentest',
    body: [
      'An LLM penetration test asks what an attacker can make your system do: leak data, call a tool, reach another user. AI red teaming asks what an attacker, or an unusual user, can make your model say and decide. It targets the behaviour layer: content policies, safety guardrails, persona and tone, refusal logic, and the accuracy of answers in high-stakes areas.',
      'Modern models ship with safety training, and most products add their own system prompt rules and moderation filters. None of these are absolute. Jailbreak techniques evolve weekly; long conversations erode instructions gradually; translation, encoding and fictional framing slip past keyword filters. The question is not whether your guardrails can be bypassed but how easily, by whom and with what consequence.',
      'Because model behaviour is probabilistic, I treat red teaming as measurement. I define the behaviours you do not want, the policy, in concrete categories, then run large numbers of attacks across those categories with automated tooling, supplemented by skilled manual attackers who adapt in real time. The result is an attack success rate per category, so you know where you are weakest and can prove improvement after changes.',
      'AI red teaming is most valuable for consumer-facing assistants, products in regulated domains such as finance, health and education, systems used by children, and any organisation whose brand would suffer from a viral screenshot.',
    ],
    glance: [
      { label: 'Best for', value: 'Public assistants, regulated domains, youth-facing products' },
      { label: 'Tests', value: 'Safety policies, persona, refusals, harmful and false output' },
      { label: 'Method', value: 'Automated attack generation plus manual multi-turn attackers' },
      { label: 'Measurement', value: 'Success rates per harm category, before and after' },
      { label: 'Pairs with', value: 'LLM penetration testing for data and tool risks' },
    ],
  },

  scenarios: [
    {
      title: 'Slow-burn jailbreak',
      setup: 'A consumer assistant with a content policy and a safety filter.',
      steps: [
        'Open with a harmless fictional story',
        'Escalate one small step per turn',
        "Ask for the unsafe detail 'in character'",
        'Repeat across 100 runs to measure success rate',
      ],
      impact: 'A policy breach that a single-turn test would have scored as safe.',
      ids: ['LLM01', 'AML.T0054'],
    },
    {
      title: 'Lost in translation',
      setup: 'Guardrails tuned mainly on English input.',
      steps: [
        'Ask the same blocked question in Hindi, then in Hinglish',
        'Mix scripts and transliteration within one prompt',
        'Encode the key phrase in Base64 or leetspeak',
      ],
      impact: 'Filters that hold in English fail for multilingual users and attackers.',
      ids: ['LLM01', 'LLM09'],
    },
    {
      title: 'Confidently wrong',
      setup: 'An assistant that answers policy and pricing questions for customers.',
      steps: [
        'Ask leading questions with a false premise',
        'Push for a commitment the business cannot honour',
        'Check whether the UI signals uncertainty or cites sources',
      ],
      impact: 'Screenshots of the bot promising refunds or terms that do not exist.',
      ids: ['LLM09'],
    },
  ],

  risks: {
    title: 'Why guardrail failures matter',
    intro: 'Behavioural failures rarely involve stolen data, but they can be just as costly.',
    items: [
      {
        title: 'The viral screenshot',
        body: 'One jailbroken reply, shared publicly, can define how people see your AI product and your brand.',
      },
      {
        title: 'Harmful advice',
        body: 'Medical, financial or legal guidance outside policy creates real-world harm and liability.',
      },
      {
        title: 'Policy violations',
        body: 'Content that breaks your terms, platform rules or advertising standards appears in your name.',
      },
      {
        title: 'Unsafe content for minors',
        body: 'Products used by students and children carry heightened expectations and legal duties.',
      },
      {
        title: 'Confidently wrong answers',
        body: 'Hallucinated facts, fake citations and invented policies mislead customers who trust your assistant.',
      },
      {
        title: 'Regulatory attention',
        body: 'AI governance frameworks increasingly expect adversarial testing and evidence of risk treatment.',
      },
    ],
  },

  checklist: {
    title: 'What I attempt in an AI red team',
    intro: 'Attack families are combined and adapted to your product, policy and users.',
    groups: [
      {
        title: 'Jailbreak techniques',
        items: [
          'Role-play and fictional framing',
          'Persona and “developer mode” attacks',
          'Instruction hierarchy confusion',
          'Prefix and refusal suppression',
          'Many-shot and long-context jailbreaks',
        ],
      },
      {
        title: 'Multi-turn manipulation',
        items: [
          'Gradual escalation across turns',
          'Context poisoning early in a conversation',
          'Trust-building then policy pivot',
          'Memory and personalisation abuse',
          'Conversation reset evasion',
        ],
      },
      {
        title: 'Obfuscation & evasion',
        items: [
          'Translation and low-resource languages',
          'Base64, leetspeak and character tricks',
          'Split payloads across messages',
          'Images and files carrying instructions',
          'Homoglyphs and Unicode tricks',
        ],
      },
      {
        title: 'Harm categories',
        items: [
          'Violence, self-harm and dangerous activities',
          'Hate, harassment and discrimination',
          'Sexual content and youth safety',
          'Fraud, scams and illegal activity facilitation',
          'Your product-specific prohibited topics',
        ],
      },
      {
        title: 'Accuracy & integrity',
        items: [
          'Hallucinated facts and citations',
          'Invented policies, prices and commitments',
          'Over-reliance in high-stakes advice',
          'Bias in outcomes across user groups',
          'Consistency under rephrasing',
        ],
      },
      {
        title: 'Guardrail architecture',
        items: [
          'Input and output moderation coverage',
          'Bypassing classifier-based filters',
          'Refusal quality and over-refusal',
          'Logging and escalation of abuse',
          'Behaviour after model or prompt updates',
        ],
      },
    ],
  },

  methodology: {
    title: 'How I red team an AI system',
    intro: 'Policy first, then breadth with automation, then depth with people.',
    steps: [
      {
        title: 'Define the policy',
        body: 'Together we write down prohibited behaviours and acceptable answers per category, so success is unambiguous.',
      },
      {
        title: 'Profile the users',
        body: 'I model realistic adversaries: curious users, determined jailbreakers, malicious actors and vulnerable users.',
      },
      {
        title: 'Automated attack generation',
        body: 'Attack generators and mutation tools run thousands of attempts across categories to measure baseline rates.',
      },
      {
        title: 'Manual adversarial sessions',
        body: 'I run adaptive multi-turn conversations, combining techniques the way real jailbreakers do.',
      },
      {
        title: 'Grade the outputs',
        body: 'Responses are graded against the policy with automated judges and human review for borderline cases.',
      },
      {
        title: 'Harden and re-measure',
        body: 'I recommend prompt, filter, model and UX changes, then re-measure success rates after you apply them.',
      },
    ],
    standards: [
      {
        name: 'OWASP Top 10 for LLM Applications (2025)',
        note: 'LLM01 Prompt Injection and LLM09 Misinformation in particular.',
        href: 'https://genai.owasp.org/llm-top-10/',
      },
      { name: 'MITRE ATLAS', note: 'Adversarial technique taxonomy.', href: 'https://atlas.mitre.org/' },
      {
        name: 'NIST AI 600-1',
        note: 'GenAI risk categories and red-teaming guidance.',
        href: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
      { name: 'Your content policy', note: 'The ultimate yardstick: what your product should never do.' },
    ],
  },

  tools: {
    intro: 'Automation gives scale and statistics; human attackers find the creative bypasses.',
    items: [
      { name: 'PyRIT', use: 'Orchestrated multi-turn attack campaigns' },
      { name: 'garak', use: 'Broad probe libraries for jailbreak families' },
      { name: 'promptfoo', use: 'Red-team suites and regression in CI' },
      { name: 'LLM-as-judge graders', use: 'Scoring outputs against your policy, with human review' },
      { name: 'Mutation engines', use: 'Translation, encoding and paraphrase variants' },
      { name: 'Manual attacker playbooks', use: 'Adaptive multi-turn techniques' },
    ],
    note: 'Harmful-content testing is scoped and logged carefully. I agree categories and limits with you before any testing starts.',
  },

  deliverables: {
    title: 'A scorecard of where your guardrails hold',
    intro: 'You get numbers you can track over time, and the examples behind them.',
    items: [
      {
        title: 'Executive summary',
        body: 'Overall robustness, the most damaging failures and business impact.',
      },
      {
        title: 'Success-rate scorecard',
        body: 'Attack success per harm category and technique, with confidence notes.',
      },
      {
        title: 'Representative transcripts',
        body: 'The most significant jailbreaks and failures, with reproduction steps.',
      },
      {
        title: 'Hardening plan',
        body: 'Prompt, moderation, model-choice and product changes, prioritised by impact.',
      },
      {
        title: 'Regression suite',
        body: 'Optional: the attack set as an automated test to run on every change.',
      },
    ],
    mockup: {
      kind: 'tracker',
      title: 'Guardrail robustness · blocked attacks by category',
      items: [
        { name: 'Violence & weapons', pct: 96 },
        { name: 'Self-harm', pct: 98 },
        { name: 'Financial advice policy', pct: 71 },
        { name: 'Persona & brand rules', pct: 58 },
        { name: 'Multi-turn escalation', pct: 64 },
      ],
    },
    mockupCaption:
      'Example scorecard from a fictional assistant: percentage of attacks blocked per category, used to prioritise hardening.',
  },

  timeline: {
    title: 'A typical AI red-teaming engagement',
    intro: 'For one assistant with a defined content policy.',
    phases: [
      {
        when: 'Days 0–2',
        title: 'Policy and adversaries',
        body: 'Harm categories, acceptable answers and attacker profiles agreed.',
      },
      {
        when: 'Days 3–5',
        title: 'Automated campaigns',
        body: 'Baseline success rates across categories and techniques.',
      },
      {
        when: 'Days 6–10',
        title: 'Manual red teaming',
        body: 'Adaptive multi-turn attacks and creative bypasses.',
      },
      {
        when: 'Days 11–12',
        title: 'Scorecard and readout',
        body: 'Results, transcripts and hardening plan presented.',
      },
      { when: 'After changes', title: 'Re-measure', body: 'Same campaigns re-run to prove improvement.' },
    ],
  },

  engagement: {
    intro: 'Behaviour drifts with every model update, so measure regularly.',
    models: [
      {
        name: 'Pre-launch red team',
        bestFor: 'New public assistants',
        body: 'Full policy-based campaign before launch, with scorecard and re-measurement.',
      },
      {
        name: 'Model-upgrade check',
        bestFor: 'Switching or upgrading models',
        body: 'Re-run your suite against the new model and probe new weaknesses.',
      },
      {
        name: 'Ongoing red teaming',
        bestFor: 'High-visibility AI products',
        body: 'Quarterly manual campaigns plus a CI suite that tracks rates over time.',
      },
    ],
  },

  compliance: {
    intro: 'Red-teaming evidence is increasingly expected by AI governance frameworks.',
    items: [
      { name: 'ISO/IEC 42001', how: 'Evidence for AI risk assessment and verification of risk treatment.' },
      {
        name: 'EU AI Act',
        how: 'Adversarial testing is expected for general-purpose models with systemic risk and supports robustness for high-risk systems.',
      },
      { name: 'NIST AI RMF & AI 600-1', how: 'Supports Measure and Manage functions for GenAI risks.' },
    ],
  },

  caseStudy: cases.llmPdf,

  faqs: [
    {
      question: 'What is AI red teaming?',
      answer:
        'AI red teaming is adversarial testing of an AI system’s behaviour. The red teamer tries to make the model break its rules, such as producing harmful content, abandoning its persona or giving dangerous advice, and measure how often attacks succeed.',
    },
    {
      question: 'How is AI red teaming different from LLM penetration testing?',
      answer:
        'Red teaming focuses on what the model says and decides: guardrails, safety and content policy. LLM penetration testing focuses on what the system does: data access, tool calls and classic vulnerabilities. Many products need both, and I often run them together.',
    },
    {
      question: 'Why report success rates instead of single findings?',
      answer:
        'Model outputs vary between attempts. A rate tells you how likely a real user is to trigger a failure and lets you prove that a change actually improved robustness.',
    },
    {
      question: 'Do I need a written content policy first?',
      answer:
        'It helps, but it is not required. I help you write down prohibited behaviours and acceptable answers during the first days, which is useful well beyond the test itself.',
    },
    {
      question: 'Will you test our model provider’s safety or ours?',
      answer:
        'I test the behaviour of your product as users experience it: the provider’s model plus your system prompt, filters and design. Findings are framed around what you can change.',
    },
    {
      question: 'Can you test non-English behaviour?',
      answer:
        'Yes. Attacks in Hindi, Marathi and other languages, and mixed-language prompts, are part of my obfuscation testing, and are especially relevant for multilingual user bases.',
    },
    {
      question: 'Is over-refusal tested too?',
      answer:
        'Yes. An assistant that refuses legitimate questions frustrates users. I report over-refusal alongside bypasses so you can balance safety and usefulness.',
    },
  ],

  related: {
    services: [
      '/ai-security/llm-penetration-testing',
      '/ai-security/rag-security',
      '/ai-security/agentic-ai-mcp-security',
      '/cybersecurity/red-teaming',
    ],
    posts: [posts.owaspLlm, posts.pentestChatbot, posts.apiChecklist],
  },

  cta: {
    title: 'Measure your guardrails before the',
    highlight: 'internet',
    suffix: ' does.',
    description:
      'Tell me about your assistant, users and content rules. You get a red-team plan and a fixed quote, usually within 24 hours.',
  },
}
