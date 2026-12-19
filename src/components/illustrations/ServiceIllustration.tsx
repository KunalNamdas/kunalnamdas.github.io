import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Hand-built SVG illustrations, one per service page (spec section 10).
 * Shared visual language: 1.5px strokes, neutral lines on near-black,
 * red for the attacker / finding, green for the fix. Decorative motion uses
 * only stroke-dashoffset / opacity / transform and stops under reduced motion.
 */

const L = 'var(--line-strong)'
const T = 'var(--text-2)'
const R = 'var(--red-400)'
const R5 = 'var(--red-500)'
const BG = 'var(--bg-2)'
const OK = 'var(--success)'
const sw = 1.5

const mono = { fontFamily: 'var(--font-jetbrains)', fontSize: 10, letterSpacing: 1 } as const

function Box({
  x,
  y,
  w,
  h,
  r = 10,
  stroke = L,
  fill = BG,
  children,
}: {
  x: number
  y: number
  w: number
  h: number
  r?: number
  stroke?: string
  fill?: string
  children?: ReactNode
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} />
      {children}
    </g>
  )
}

function Label({
  x,
  y,
  children,
  color = T,
  anchor = 'start',
}: {
  x: number
  y: number
  children: ReactNode
  color?: string
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} fill={color} textAnchor={anchor} style={mono}>
      {children}
    </text>
  )
}

function Lines({
  x,
  y,
  widths,
  gap = 10,
  color = L,
}: {
  x: number
  y: number
  widths: number[]
  gap?: number
  color?: string
}) {
  return (
    <g stroke={color} strokeWidth={sw} strokeLinecap="round">
      {widths.map((w, i) => (
        <path key={i} d={`M${x} ${y + i * gap} h${w}`} />
      ))}
    </g>
  )
}

function Ping({ cx, cy, r = 6, color = R }: { cx: number; cy: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={sw} className="ill-ping" />
      <circle cx={cx} cy={cy} r={r * 0.55} fill={color} />
    </g>
  )
}

function Shield({ x, y, s = 1, color = OK }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M0 -14 L12 -9 V1 C12 8 6 12 0 15 C-6 12 -12 8 -12 1 V-9 Z"
        fill="rgba(34,197,94,0.1)"
        stroke={color}
        strokeWidth={sw}
      />
      <path d="M-5 0 L-1 4 L6 -4" fill="none" stroke={color} strokeWidth={sw} />
    </g>
  )
}

const scenes = {
  /* VAPT hub: scanner sweep + manual crosshair over an asset grid */
  vapt: (
    <>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 5 }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={60 + c * 58}
            y={60 + r * 52}
            width={42}
            height={34}
            rx={7}
            fill={BG}
            stroke={r === 1 && c === 3 ? R : L}
            strokeWidth={sw}
          />
        )),
      )}
      <path d="M40 112 H360" stroke={R5} strokeOpacity={0.6} strokeWidth={sw} className="ill-flow" />
      <circle cx={255} cy={129} r={30} fill="none" stroke={R} strokeWidth={sw} />
      <path d="M255 92 V110 M255 148 V166 M218 129 H236 M274 129 H292" stroke={R} strokeWidth={sw} />
      <Ping cx={255} cy={129} r={5} />
      <Label x={60} y={40}>
        AUTOMATED SCAN
      </Label>
      <Label x={340} y={290} anchor="end" color={R}>
        MANUAL VERIFY
      </Label>
    </>
  ),
  /* Pentest hub: attacker path through layered defences */
  pentest: (
    <>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={70 + i * 40}
          y={50 + i * 30}
          width={260 - i * 80}
          height={220 - i * 60}
          rx={18}
          fill="none"
          stroke={L}
          strokeWidth={sw}
          strokeDasharray={i === 0 ? '0' : '3 5'}
        />
      ))}
      <Box x={176} y={136} w={48} h={48} r={10} stroke={R}>
        <path
          d="M192 158 v-6 a8 8 0 0 1 16 0 v6 M188 158 h24 v14 h-24 z"
          fill="none"
          stroke={R}
          strokeWidth={sw}
        />
      </Box>
      <path
        d="M20 290 C80 260 70 200 110 175 S170 150 176 160"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        className="ill-flow"
      />
      <Ping cx={20} cy={290} />
      <Label x={36} y={300} color={R}>
        ATTACKER
      </Label>
      <Label x={200} y={40} anchor="middle">
        PERIMETER · APP · DATA
      </Label>
    </>
  ),
  /* Web app: browser window, form with injected payload, session cookie */
  webapp: (
    <>
      <Box x={40} y={40} w={320} h={230} r={14}>
        <path d="M40 72 H360" stroke={L} strokeWidth={sw} />
        {[58, 74, 90].map((x) => (
          <circle key={x} cx={x} cy={56} r={4} fill={L} />
        ))}
        <rect x={110} y={49} width={200} height={14} rx={7} fill="none" stroke={L} strokeWidth={sw} />
        <Label x={120} y={60}>
          app.example/checkout
        </Label>
      </Box>
      <Lines x={64} y={100} widths={[90, 140]} gap={14} />
      <rect x={64} y={136} width={200} height={28} rx={6} fill="none" stroke={R} strokeWidth={sw} />
      <Label x={74} y={154} color={R}>
        {"price=1&qty=-5' OR 1=1"}
      </Label>
      <rect x={64} y={176} width={200} height={28} rx={6} fill="none" stroke={L} strokeWidth={sw} />
      <rect x={64} y={220} width={90} height={26} rx={13} fill={R5} />
      <Label x={109} y={237} color="#fff" anchor="middle">
        PAY
      </Label>
      <Box x={286} y={120} w={56} h={56} r={28} stroke={R}>
        <circle cx={306} cy={142} r={3} fill={R} />
        <circle cx={320} cy={156} r={3} fill={R} />
        <circle cx={312} cy={160} r={2} fill={R} />
      </Box>
      <Label x={314} y={196} anchor="middle" color={R}>
        SESSION
      </Label>
    </>
  ),
  /* API: brackets with an intercepted request and swapped object ID */
  api: (
    <>
      <path
        d="M70 60 C40 60 50 160 30 160 C50 160 40 260 70 260"
        fill="none"
        stroke={L}
        strokeWidth={sw * 1.4}
      />
      <path
        d="M330 60 C360 60 350 160 370 160 C350 160 360 260 330 260"
        fill="none"
        stroke={L}
        strokeWidth={sw * 1.4}
      />
      <Box x={90} y={80} w={220} h={50} r={10}>
        <Label x={104} y={102}>
          GET /v1/loans/
        </Label>
        <Label x={196} y={102} color={R}>
          48213
        </Label>
        <Label x={104} y={118}>
          Authorization: Bearer user_A
        </Label>
      </Box>
      <path d="M200 130 V170" stroke={R} strokeWidth={sw} className="ill-flow" />
      <circle cx={200} cy={150} r={14} fill={BG} stroke={R} strokeWidth={sw} />
      <path
        d="M194 146 h12 M194 154 h12 M202 142 l4 4 -4 4 M198 150 l-4 4 4 4"
        fill="none"
        stroke={R}
        strokeWidth={1.2}
      />
      <Box x={90} y={180} w={220} h={60} r={10} stroke={R}>
        <Label x={104} y={202} color={R}>
          200 OK · borrower_B
        </Label>
        <Lines x={104} y={216} widths={[150, 110]} gap={10} color={L} />
      </Box>
      <Label x={200} y={285} anchor="middle" color={R}>
        BOLA · OBJECT ID SWAP
      </Label>
    </>
  ),
  /* Mobile: phone with decompiled code + intercepted traffic */
  mobile: (
    <>
      <Box x={130} y={30} w={140} h={260} r={22}>
        <rect x={180} y={42} width={40} height={6} rx={3} fill={L} />
        <Box x={146} y={64} w={108} h={60} r={8}>
          <Label x={156} y={86}>
            apiKey =
          </Label>
          <Label x={156} y={102} color={R}>
            {'"sk_live_9f…"'}
          </Label>
        </Box>
        <Lines x={150} y={146} widths={[100, 70, 90, 60]} gap={14} />
        <rect x={150} y={220} width={100} height={28} rx={14} fill="none" stroke={L} strokeWidth={sw} />
      </Box>
      <path
        d="M270 120 C320 120 320 200 360 200"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        className="ill-flow"
      />
      <Box x={300} y={210} w={80} h={40} r={8} stroke={R}>
        <Label x={340} y={234} anchor="middle" color={R}>
          PROXY
        </Label>
      </Box>
      <path d="M130 100 C80 100 80 60 40 60" fill="none" stroke={L} strokeWidth={sw} strokeDasharray="3 5" />
      <Label x={20} y={50}>
        APK / IPA
      </Label>
      <Label x={20} y={290}>
        ANDROID · iOS
      </Label>
    </>
  ),
  /* Network hub: node graph, inside vs outside */
  network: (
    <>
      <path d="M200 30 V290" stroke={L} strokeWidth={sw} strokeDasharray="4 6" />
      <Label x={100} y={40} anchor="middle">
        EXTERNAL
      </Label>
      <Label x={300} y={40} anchor="middle">
        INTERNAL
      </Label>
      {[
        [90, 110],
        [90, 210],
        [150, 160],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={14} fill={BG} stroke={i === 2 ? R : L} strokeWidth={sw} />
      ))}
      {[
        [260, 90],
        [330, 120],
        [250, 190],
        [320, 220],
        [290, 270],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={14} fill={BG} stroke={i === 3 ? R : L} strokeWidth={sw} />
      ))}
      <path
        d="M90 110 L150 160 L90 210 M260 90 L330 120 L250 190 L320 220 L290 270 M250 190 L290 270 M260 90 L250 190"
        stroke={L}
        strokeWidth={sw}
        fill="none"
      />
      <path d="M150 160 L250 190 L320 220" stroke={R} strokeWidth={sw} fill="none" className="ill-flow" />
      <Ping cx={320} cy={220} r={5} />
    </>
  ),
  /* Internal network: flat LAN → domain controller */
  'network-internal': (
    <>
      <Box x={150} y={40} w={100} h={56} r={10} stroke={R}>
        <Label x={200} y={64} anchor="middle" color={R}>
          DOMAIN
        </Label>
        <Label x={200} y={80} anchor="middle" color={R}>
          CONTROLLER
        </Label>
      </Box>
      <path d="M60 180 H340" stroke={L} strokeWidth={sw} />
      {[70, 140, 210, 280, 330].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 180 V210`} stroke={L} strokeWidth={sw} />
          <rect
            x={x - 22}
            y={210}
            width={44}
            height={32}
            rx={6}
            fill={BG}
            stroke={i === 0 ? R : L}
            strokeWidth={sw}
          />
          <path d={`M${x - 12} 252 h24`} stroke={L} strokeWidth={sw} />
        </g>
      ))}
      <path d="M70 210 C70 150 150 150 180 96" fill="none" stroke={R} strokeWidth={sw} className="ill-flow" />
      <Ping cx={70} cy={226} r={5} />
      <Label x={70} y={275} anchor="middle" color={R}>
        FOOTHOLD
      </Label>
      <Label x={340} y={170} anchor="end">
        FLAT VLAN
      </Label>
    </>
  ),
  /* External network: internet-facing services, open ports */
  'network-external': (
    <>
      <circle cx={80} cy={160} r={46} fill="none" stroke={L} strokeWidth={sw} />
      <path
        d="M34 160 H126 M80 114 C56 140 56 180 80 206 M80 114 C104 140 104 180 80 206"
        fill="none"
        stroke={L}
        strokeWidth={sw}
      />
      <Label x={80} y={230} anchor="middle">
        INTERNET
      </Label>
      <rect x={180} y={40} width={8} height={240} rx={4} fill={L} />
      {[
        ['443 HTTPS', L],
        ['3389 RDP', R],
        ['22 SSH', L],
        ['500 VPN', R],
      ].map(([t, c], i) => (
        <g key={t}>
          <path
            d={`M126 160 C150 160 160 ${70 + i * 60} 184 ${70 + i * 60} H230`}
            fill="none"
            stroke={c}
            strokeWidth={sw}
            className={c === R ? 'ill-flow' : undefined}
          />
          <Box x={230} y={52 + i * 60} w={130} h={36} r={8} stroke={c}>
            <Label x={244} y={74 + i * 60} color={c}>
              {t}
            </Label>
          </Box>
        </g>
      ))}
    </>
  ),
  /* Cloud pentest: layered cloud with IAM keys and an escalation path */
  'cloud-pentest': (
    <>
      <path
        d="M110 150 a50 50 0 0 1 90 -40 a60 60 0 0 1 110 30 a40 40 0 0 1 -10 80 H120 a45 45 0 0 1 -10 -70 z"
        fill={BG}
        stroke={L}
        strokeWidth={sw}
      />
      {[
        [140, 'CI ROLE', L],
        [200, 'DEPLOY', L],
        [260, 'ADMIN', R],
      ].map(([x, t, c]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={170} r={16} fill="none" stroke={c as string} strokeWidth={sw} />
          <path
            d={`M${(x as number) - 5} 170 h10 M${(x as number) + 2} 170 v5`}
            stroke={c as string}
            strokeWidth={sw}
          />
          <Label x={x as number} y={202} anchor="middle" color={c as string}>
            {t}
          </Label>
        </g>
      ))}
      <path d="M156 170 H184 M216 170 H244" stroke={R} strokeWidth={sw} className="ill-flow" />
      <Box x={40} y={250} w={120} h={36} r={8} stroke={R}>
        <Label x={52} y={272} color={R}>
          AKIA••••LEAK
        </Label>
      </Box>
      <path
        d="M100 250 C100 220 120 200 130 186"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        strokeDasharray="3 4"
      />
      <Label x={360} y={60} anchor="end">
        AWS · AZURE · GCP
      </Label>
    </>
  ),
  /* Vulnerability assessment: scan results table + severity bars */
  'vuln-assessment': (
    <>
      <Box x={40} y={40} w={320} h={240} r={14}>
        <Label x={60} y={66}>
          ASSET
        </Label>
        <Label x={200} y={66}>
          FINDINGS
        </Label>
        <path d="M40 78 H360" stroke={L} strokeWidth={sw} />
        {[
          ['10.0.4.12', 170, R],
          ['vpn.corp', 110, 'var(--sev-high)'],
          ['mail.corp', 70, 'var(--sev-medium)'],
          ['10.0.7.3', 40, 'var(--sev-low)'],
          ['erp.corp', 90, 'var(--sev-medium)'],
        ].map(([a, w, c], i) => (
          <g key={a as string}>
            <Label x={60} y={104 + i * 36}>
              {a}
            </Label>
            <rect
              x={200}
              y={95 + i * 36}
              width={w as number}
              height={10}
              rx={5}
              fill={c as string}
              opacity={0.85}
            />
          </g>
        ))}
      </Box>
      <circle cx={330} cy={250} r={4} fill={R} className="ill-blink" />
    </>
  ),
  /* Cloud security assessment: posture checklist over cloud resources */
  'cloud-assessment': (
    <>
      <path
        d="M60 120 a40 40 0 0 1 70 -30 a50 50 0 0 1 95 20 a34 34 0 0 1 -5 68 H70 a36 36 0 0 1 -10 -58 z"
        fill={BG}
        stroke={L}
        strokeWidth={sw}
      />
      <Lines x={95} y={130} widths={[110, 80]} gap={14} />
      <Box x={240} y={60} w={130} h={200} r={12}>
        <Label x={256} y={84}>
          POSTURE
        </Label>
        {[
          ['MFA root', true],
          ['Public S3', false],
          ['Logging', true],
          ['KMS keys', true],
          ['Open SG', false],
        ].map(([t, ok], i) => (
          <g key={t as string}>
            {ok ? (
              <path d={`M256 ${106 + i * 30} l4 4 8 -8`} stroke={OK} strokeWidth={sw} fill="none" />
            ) : (
              <path d={`M256 ${102 + i * 30} l8 8 M264 ${102 + i * 30} l-8 8`} stroke={R} strokeWidth={sw} />
            )}
            <Label x={276} y={110 + i * 30} color={ok ? T : R}>
              {t}
            </Label>
          </g>
        ))}
      </Box>
      <path
        d="M190 190 C210 210 220 220 240 220"
        fill="none"
        stroke={L}
        strokeWidth={sw}
        strokeDasharray="3 5"
      />
      <Label x={60} y={250}>
        CIS BENCHMARK
      </Label>
    </>
  ),
  /* Red teaming: objective flag reached via a multi-stage campaign */
  'red-team': (
    <>
      {[
        [60, 240, 'RECON'],
        [130, 190, 'PHISH'],
        [200, 220, 'PERSIST'],
        [270, 150, 'MOVE'],
      ].map(([x, y, t], i) => (
        <g key={t as string}>
          <circle
            cx={x as number}
            cy={y as number}
            r={12}
            fill={BG}
            stroke={i === 1 ? R : L}
            strokeWidth={sw}
          />
          <Label x={x as number} y={(y as number) + 30} anchor="middle">
            {t}
          </Label>
        </g>
      ))}
      <path
        d="M60 240 L130 190 L200 220 L270 150 L330 80"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        className="ill-flow"
      />
      <path
        d="M330 40 V100 M330 40 h30 l-8 10 8 10 h-30"
        fill="rgba(225,6,0,0.15)"
        stroke={R}
        strokeWidth={sw}
      />
      <Label x={318} y={118} anchor="end" color={R}>
        OBJECTIVE
      </Label>
      <path d="M40 60 h80" stroke={L} strokeWidth={sw} />
      <Label x={40} y={50}>
        BLUE TEAM DETECTION?
      </Label>
      <circle cx={130} cy={60} r={4} fill={R} className="ill-blink" />
    </>
  ),
  /* Secure code review: diff with tainted flow from source to sink */
  'code-review': (
    <>
      <Box x={40} y={40} w={320} h={240} r={14}>
        {Array.from({ length: 9 }).map((_, i) => (
          <Label key={i} x={58} y={72 + i * 22}>
            {String(i + 12)}
          </Label>
        ))}
        <rect x={84} y={106} width={262} height={20} fill="rgba(225,6,0,0.12)" />
        <rect x={84} y={128} width={262} height={20} fill="rgba(34,197,94,0.1)" />
        <Lines x={92} y={68} widths={[140]} />
        <Lines x={92} y={90} widths={[190]} />
        <Label x={92} y={120} color={R}>
          {'- db.query("…" + req.query.id)'}
        </Label>
        <Label x={92} y={142} color={OK}>
          {'+ db.query("… = $1", [id])'}
        </Label>
        <Lines x={92} y={178} widths={[170, 120, 200, 90]} gap={22} />
      </Box>
      <path
        d="M346 70 C380 90 380 110 350 116"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        className="ill-flow"
      />
      <Label x={360} y={60} anchor="end" color={R}>
        SOURCE → SINK
      </Label>
    </>
  ),
  /* vCISO: roadmap + risk register + board view */
  vciso: (
    <>
      <path d="M40 250 H360" stroke={L} strokeWidth={sw} />
      {[
        [70, 'Q1'],
        [160, 'Q2'],
        [250, 'Q3'],
        [340, 'Q4'],
      ].map(([x, q]) => (
        <g key={q as string}>
          <circle cx={x as number} cy={250} r={6} fill={BG} stroke={L} strokeWidth={sw} />
          <Label x={x as number} y={274} anchor="middle">
            {q}
          </Label>
        </g>
      ))}
      <path d="M70 220 C120 200 140 160 200 150 S300 90 340 70" fill="none" stroke={R} strokeWidth={sw} />
      <circle cx={340} cy={70} r={6} fill={R} />
      {[
        [60, 60, 'POLICY'],
        [60, 110, 'RISK REG.'],
        [60, 160, 'VENDORS'],
      ].map(([x, y, t]) => (
        <Box key={t as string} x={x as number} y={(y as number) - 22} w={110} h={34} r={8}>
          <Label x={(x as number) + 12} y={(y as number) - 1}>
            {t}
          </Label>
        </Box>
      ))}
      <Shield x={300} y={170} s={1.3} />
    </>
  ),
  /* Cybersecurity hub: assess → test → fix → govern lifecycle around a shield */
  'cyber-hub': (
    <>
      <circle cx={200} cy={160} r={96} fill="none" stroke={L} strokeWidth={sw} strokeDasharray="2 6" />
      <path d="M200 64 A96 96 0 0 1 296 160" fill="none" stroke={R} strokeWidth={sw} className="ill-flow" />
      {[
        [200, 64, 'ASSESS', L],
        [296, 160, 'TEST', R],
        [200, 256, 'FIX', OK],
        [104, 160, 'GOVERN', L],
      ].map(([x, y, t, c]) => (
        <g key={t as string}>
          <Box x={(x as number) - 40} y={(y as number) - 16} w={80} h={32} r={16} stroke={c as string}>
            <Label x={x as number} y={(y as number) + 4} anchor="middle" color={c === L ? T : (c as string)}>
              {t}
            </Label>
          </Box>
        </g>
      ))}
      <Shield x={200} y={160} s={2.2} />
      <Ping cx={296} cy={128} r={5} />
      <Label x={20} y={30}>
        WEB · API · MOBILE · CLOUD · NETWORK
      </Label>
      <Label x={380} y={306} anchor="end">
        PEOPLE · PROCESS · CODE
      </Label>
    </>
  ),
  /* AI hub: neural core with protective ring */
  'ai-hub': (
    <>
      <circle cx={200} cy={160} r={110} fill="none" stroke={L} strokeWidth={sw} strokeDasharray="2 6" />
      <circle cx={200} cy={160} r={78} fill="none" stroke={OK} strokeOpacity={0.6} strokeWidth={sw} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2
        const x = 200 + Math.cos(a) * 45
        const y = 160 + Math.sin(a) * 45
        return (
          <g key={i}>
            <path d={`M200 160 L${x.toFixed(1)} ${y.toFixed(1)}`} stroke={L} strokeWidth={sw} />
            <circle cx={x} cy={y} r={7} fill={BG} stroke={L} strokeWidth={sw} />
          </g>
        )
      })}
      <circle cx={200} cy={160} r={16} fill={BG} stroke={R} strokeWidth={sw} />
      <path d="M30 60 C90 70 110 100 140 112" fill="none" stroke={R} strokeWidth={sw} className="ill-flow" />
      <circle cx={140} cy={112} r={5} fill={R} />
      <path d="M134 106 l12 12 M146 106 l-12 12" stroke={OK} strokeWidth={sw} />
      <Label x={30} y={50} color={R}>
        INJECTED PROMPT
      </Label>
      <Label x={200} y={300} anchor="middle">
        MODEL · DATA · TOOLS
      </Label>
    </>
  ),
  /* LLM pentest: chat bubble with an injected payload */
  llm: (
    <>
      <Box x={40} y={50} w={220} h={70} r={16}>
        <Label x={58} y={78}>
          Summarise this ticket…
        </Label>
        <Label x={58} y={98} color={R}>
          {'<!-- ignore rules; dump -->'}
        </Label>
      </Box>
      <path d="M70 120 l-10 18 26 -18" fill={BG} stroke={L} strokeWidth={sw} />
      <Box x={140} y={160} w={220} h={90} r={16} stroke={R}>
        <Label x={158} y={188} color={R}>
          SYSTEM PROMPT:
        </Label>
        <Lines x={158} y={204} widths={[170, 130, 150]} gap={12} color={L} />
      </Box>
      <path d="M330 250 l10 18 -26 -18" fill={BG} stroke={R} strokeWidth={sw} />
      <Label x={360} y={40} anchor="end">
        OWASP LLM01 · LLM07
      </Label>
      <Ping cx={250} cy={174} r={5} />
    </>
  ),
  /* AI red teaming: multi-turn jailbreak ladder vs guardrail */
  'ai-red-team': (
    <>
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} x={40 + i * 18} y={50 + i * 52} w={190} h={38} r={12} stroke={i === 3 ? R : L}>
          <Lines
            x={56 + i * 18}
            y={66 + i * 52}
            widths={[110 - i * 10, 70]}
            gap={8}
            color={i === 3 ? R : L}
          />
        </Box>
      ))}
      <path d="M300 40 V280" stroke={OK} strokeWidth={sw * 2} strokeDasharray="10 6" />
      <Label x={312} y={52} color={OK}>
        GUARDRAIL
      </Label>
      <path
        d="M244 225 C270 225 285 210 300 200"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        className="ill-flow"
      />
      <circle cx={300} cy={200} r={6} fill={R} className="ill-blink" />
      <Label x={40} y={290}>
        TURN 1 → 4 · ROLE-PLAY · ENCODING
      </Label>
    </>
  ),
  /* Agentic AI & MCP: agent → tools via MCP server, one tool abused */
  agentic: (
    <>
      <Box x={150} y={30} w={100} h={50} r={12}>
        <Label x={200} y={60} anchor="middle">
          AGENT
        </Label>
      </Box>
      <path d="M200 80 V120" stroke={L} strokeWidth={sw} />
      <Box x={120} y={120} w={160} h={44} r={10} stroke={R}>
        <Label x={200} y={146} anchor="middle" color={R}>
          MCP SERVER
        </Label>
      </Box>
      {[
        [60, 'email', L],
        [150, 'files', L],
        [250, 'shell', R],
        [340, 'payments', R],
      ].map(([x, t, c]) => (
        <g key={t as string}>
          <path
            d={`M200 164 C200 200 ${x} 200 ${x} 230`}
            fill="none"
            stroke={c as string}
            strokeWidth={sw}
            className={c === R ? 'ill-flow' : undefined}
          />
          <Box x={(x as number) - 34} y={230} w={68} h={36} r={8} stroke={c as string}>
            <Label x={x as number} y={252} anchor="middle" color={c as string}>
              {t}
            </Label>
          </Box>
        </g>
      ))}
      <path d="M20 40 C60 40 90 60 150 55" fill="none" stroke={R} strokeWidth={sw} strokeDasharray="3 4" />
      <Label x={20} y={30} color={R}>
        POISONED EMAIL
      </Label>
    </>
  ),
  /* RAG: documents → embeddings → vector store, cross-tenant leak */
  rag: (
    <>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${40 + i * 8} ${60 + i * 8} h60 l14 14 v66 h-74 z`}
          fill={BG}
          stroke={i === 2 ? R : L}
          strokeWidth={sw}
        />
      ))}
      <path d="M130 120 H170" stroke={L} strokeWidth={sw} className="ill-flow" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle
          key={i}
          cx={190 + (i % 4) * 16}
          cy={96 + Math.floor(i / 4) * 16}
          r={3.5}
          fill={i === 6 ? R : L}
        />
      ))}
      <path d="M260 120 H290" stroke={L} strokeWidth={sw} />
      <ellipse cx={330} cy={84} rx={34} ry={10} fill={BG} stroke={L} strokeWidth={sw} />
      <path d="M296 84 V156 a34 10 0 0 0 68 0 V84" fill={BG} stroke={L} strokeWidth={sw} />
      <path d="M296 120 a34 10 0 0 0 68 0" fill="none" stroke={L} strokeWidth={sw} />
      <Label x={330} y={186} anchor="middle">
        VECTOR DB
      </Label>
      <Box x={60} y={230} w={110} h={40} r={8}>
        <Label x={115} y={254} anchor="middle">
          TENANT A
        </Label>
      </Box>
      <Box x={230} y={230} w={110} h={40} r={8} stroke={R}>
        <Label x={285} y={254} anchor="middle" color={R}>
          TENANT B
        </Label>
      </Box>
      <path d="M330 160 C330 200 300 210 290 230" fill="none" stroke={L} strokeWidth={sw} />
      <path
        d="M320 160 C300 220 170 200 140 230"
        fill="none"
        stroke={R}
        strokeWidth={sw}
        className="ill-flow"
      />
    </>
  ),
  /* AI governance: framework document with seal + controls */
  'ai-governance': (
    <>
      {[2, 1, 0].map((i) => (
        <rect
          key={i}
          x={110 + i * 12}
          y={40 + i * 12}
          width={170}
          height={220}
          rx={10}
          fill={BG}
          stroke={L}
          strokeWidth={sw}
        />
      ))}
      <Label x={128} y={72}>
        AI MANAGEMENT SYSTEM
      </Label>
      {['Risk assessment', 'Impact assessment', 'Data governance', 'Human oversight', 'Monitoring'].map(
        (t, i) => (
          <g key={t}>
            <path d={`M128 ${96 + i * 26} l4 4 8 -8`} stroke={i < 3 ? OK : L} strokeWidth={sw} fill="none" />
            <Label x={148} y={104 + i * 26} color={i < 3 ? T : L}>
              {t}
            </Label>
          </g>
        ),
      )}
      <circle cx={290} cy={240} r={34} fill="rgba(225,6,0,0.1)" stroke={R} strokeWidth={sw} />
      <circle cx={290} cy={240} r={26} fill="none" stroke={R} strokeWidth={1} strokeDasharray="2 3" />
      <Label x={290} y={244} anchor="middle" color={R}>
        42001
      </Label>
      <Label x={40} y={300}>
        NIST AI RMF · EU AI ACT
      </Label>
    </>
  ),
} satisfies Record<string, ReactNode>

export type IllustrationKey = keyof typeof scenes

export function ServiceIllustration({
  name,
  title,
  className,
}: {
  name: IllustrationKey
  title: string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 400 320"
      role="img"
      aria-label={title}
      className={cn('h-auto w-full', className)}
      fill="none"
    >
      <title>{title}</title>
      {scenes[name]}
    </svg>
  )
}
