import { Eyebrow } from '@/components/ui/Section'

const rows: [string, string, string][] = [
  ['Starting point', 'The open internet, with no credentials', 'A device or account inside your network'],
  ['Question answered', 'Can an outsider get in?', 'If someone gets in, how far can they go?'],
  [
    'Typical targets',
    'VPN gateways, firewalls, mail, RDP, exposed admin panels, DNS',
    'Active Directory, file shares, databases, OT/SCADA bridges, backups',
  ],
  [
    'Common findings',
    'Unpatched edge devices, exposed services, weak VPN auth, leaked credentials',
    'Credential reuse, Kerberoastable accounts, flat VLANs, missing SMB signing',
  ],
  ['Delivery', 'Fully remote', 'Remote via a hardened test VM, or on-site on request'],
  [
    'Typical duration',
    '3–5 testing days for a modest perimeter',
    '5–10 testing days depending on segments and sites',
  ],
]

/** Internal vs external network pentest comparison (network hub page). */
export function NetworkCompare() {
  return (
    <section aria-labelledby="compare-title" className="border-line border-t py-20 md:py-24">
      <div className="container-site">
        <Eyebrow>Internal vs external</Eyebrow>
        <h2
          id="compare-title"
          className="mt-4 max-w-3xl text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]"
        >
          Two different questions. Most organisations need both answered.
        </h2>
        <div className="border-line mt-10 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-bg-1 text-text-2 font-mono text-[0.68rem] tracking-[0.15em] uppercase">
              <tr>
                <th scope="col" className="p-4 font-medium" />
                <th scope="col" className="p-4 font-medium">
                  External network pentest
                </th>
                <th scope="col" className="p-4 font-medium">
                  Internal network pentest
                </th>
              </tr>
            </thead>
            <tbody className="divide-line divide-y">
              {rows.map(([k, e, i]) => (
                <tr key={k}>
                  <th scope="row" className="text-text-0 p-4 font-medium">
                    {k}
                  </th>
                  <td className="text-text-1 p-4">{e}</td>
                  <td className="text-text-1 p-4">{i}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
