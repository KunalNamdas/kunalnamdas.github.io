import type { IndustryContent } from '../landing-types'
import { fintech } from './fintech'
import { bankingNbfc } from './banking-nbfc'
import { saas } from './saas'
import { healthcare } from './healthcare'
import { stockbrokersAmcs } from './stockbrokers-amcs'
import { ecommerce } from './e-commerce'
import { insurance } from './insurance'
import { edtech } from './edtech'
import { manufacturingOt } from './manufacturing-ot'
import { governmentPsu } from './government-psu'

/** Industry pages (spec 7.5), in hub display order. */
export const industryPages: IndustryContent[] = [fintech, bankingNbfc, stockbrokersAmcs, insurance, saas, healthcare, ecommerce, edtech, manufacturingOt, governmentPsu]

const byPath = new Map(industryPages.map((i) => [i.path, i]))

export function getIndustry(path: string): IndustryContent | undefined {
  return byPath.get(path)
}

export function industryMetadata(i: IndustryContent) {
  return { title: i.meta.title, description: i.meta.description, path: i.path, ogImage: `/og${i.path}` }
}
