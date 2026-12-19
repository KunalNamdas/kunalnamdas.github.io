import { renderOg, ogSize } from '@/lib/og'

export const alt = 'Zenforce: VAPT and penetration testing company in Pune'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({ title: 'Built for trust. Tested against real attacks.' })
}
