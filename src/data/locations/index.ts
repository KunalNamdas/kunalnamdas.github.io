import type { LocationContent } from '../landing-types'
import { india } from './india'
import { pune } from './pune'
import { puneVapt } from './pune-vapt'
import { punePentest } from './pune-penetration-testing'
import { puneIso27001 } from './pune-iso-27001'
import { mumbai } from './mumbai'
import { bengaluru } from './bengaluru'
import { delhiNcr } from './delhi-ncr'
import { hyderabad } from './hyderabad'
import { chennai } from './chennai'
import { ahmedabad } from './ahmedabad'
import { uae } from './uae'
import { uaeVapt } from './uae-vapt'
import { usa } from './usa'
import { usaPentest } from './usa-penetration-testing'
import { uk } from './uk'
import { australia } from './australia'
import { singapore } from './singapore'

/** All location pages (spec 7.6). `/in` is served by app/in; the rest by app/locations/[...slug]. */
export const locations: LocationContent[] = [
  pune,
  puneVapt,
  punePentest,
  puneIso27001,
  india,
  mumbai,
  bengaluru,
  delhiNcr,
  hyderabad,
  chennai,
  ahmedabad,
  uae,
  uaeVapt,
  usa,
  usaPentest,
  uk,
  australia,
  singapore,
]

const byPath = new Map(locations.map((l) => [l.path, l]))

export function getLocation(path: string): LocationContent | undefined {
  return byPath.get(path)
}

export function locationMetadata(l: LocationContent) {
  return { title: l.meta.title, description: l.meta.description, path: l.path, locale: l.locale, ogImage: `/og${l.path}` }
}
