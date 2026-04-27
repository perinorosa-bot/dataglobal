// scripts/data-import/world-bank.ts
// Imports indicators from the World Bank API

const INDICATORS = {
  'NY.GDP.PCAP.CD':    'gdp_per_capita',
  'SP.POP.TOTL':       'population',
  'SI.POV.GINI':       'gini_index',
  'SH.H2O.SMDW.ZS':   'safe_water_pct',
  'SE.XPD.TOTL.GD.ZS':'education_pct_gdp',
}

export async function importWorldBank(indicator: string, years = '2000:2024') {
  const url = `https://api.worldbank.org/v2/country/all/indicator/${indicator}?format=json&per_page=300&mrv=25&date=${years}`
  const res  = await fetch(url)
  const [meta, data] = await res.json()

  return data
    .filter((d: any) => d.value !== null)
    .map((d: any) => ({
      iso3:      d.country.id,
      country:   d.country.value,
      year:      parseInt(d.date),
      value:     d.value,
      indicator: INDICATORS[indicator as keyof typeof INDICATORS] ?? indicator,
    }))
}


// scripts/data-import/sipri.ts
// SIPRI Military Expenditure — CSV download

export async function parseSipriCsv(csvText: string) {
  const lines   = csvText.split('\n').filter(Boolean)
  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''))

  return lines.slice(1).map(line => {
    const cols = line.split(',').map(c => c.trim().replace(/"/g, ''))
    const row: Record<string, string | number> = {}
    headers.forEach((h, i) => {
      row[h] = isNaN(Number(cols[i])) ? cols[i] : Number(cols[i])
    })
    return row
  })
}


// scripts/data-import/unhcr.ts
// UNHCR Refugee Data Finder API

export async function importUnhcr(year = 2024) {
  const url = `https://api.unhcr.org/population/v1/population/?limit=300&year=${year}&cf_type=REF`
  const res  = await fetch(url)
  const json = await res.json()

  return json.items?.map((d: any) => ({
    country:     d.coa_name,
    iso3:        d.coa_iso,
    year:        d.year,
    refugees:    d.refugees ?? 0,
    asylum:      d.asylum_seekers ?? 0,
    idps:        d.idps ?? 0,
    total:       (d.refugees ?? 0) + (d.asylum_seekers ?? 0) + (d.idps ?? 0),
  })) ?? []
}


// scripts/data-import/run-all.ts
// Master script — run all imports and output JSONs

import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'
import { importWorldBank } from './world-bank'
import { importUnhcr }     from './unhcr'

const OUTPUT_DIR = join(process.cwd(), 'src/data/imported')

async function main() {
  mkdirSync(OUTPUT_DIR, { recursive: true })

  console.log('Importing World Bank: GDP per capita…')
  const gdp = await importWorldBank('NY.GDP.PCAP.CD')
  writeFileSync(join(OUTPUT_DIR, 'gdp-per-capita.json'), JSON.stringify(gdp, null, 2))

  console.log('Importing World Bank: Safe water…')
  const water = await importWorldBank('SH.H2O.SMDW.ZS')
  writeFileSync(join(OUTPUT_DIR, 'safe-water.json'), JSON.stringify(water, null, 2))

  console.log('Importing UNHCR displaced persons…')
  const displaced = await importUnhcr(2024)
  writeFileSync(join(OUTPUT_DIR, 'displaced-2024.json'), JSON.stringify(displaced, null, 2))

  console.log('✓ All imports done. Files written to', OUTPUT_DIR)
}

main().catch(console.error)
