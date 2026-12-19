export const mapStart = [45.4698, 9.1864]

export const mapPlaces = [
  { id: 'duomo', label: 'Duomo di Milano', description: 'Piazza del Duomo, 20122 Milano', position: [45.4641669, 9.1916121] },
  { id: 'castello', label: 'Castello Sforzesco', description: 'Piazza Castello, 20121 Milano', position: [45.4703009, 9.1780912] },
  { id: 'arco', label: 'Arco della Pace', description: 'Piazza Sempione, 20154 Milano', position: [45.4756927, 9.1724257] },
]

function normalizePlaceName(value) {
  return value.toLocaleLowerCase('it-IT').normalize('NFD').replace(/\p{M}/gu, '')
}

export function searchLocalPlaces(query) {
  const term = normalizePlaceName(query).trim()
  if (!term) return []

  const words = term.split(/\s+/)
  return mapPlaces.filter(place => {
    const text = normalizePlaceName(`${place.label} ${place.description}`)
    return words.every(word => text.includes(word))
  })
}

async function fetchPlaceResponse(url, signal) {
  let response
  try {
    response = await fetch(url, { signal })
  } catch (error) {
    if (signal?.aborted || !(error instanceof TypeError)) throw error
  }

  if (!signal?.aborted && (!response || response.status >= 500)) {
    return fetch(url, { signal })
  }
  return response
}

export async function searchPlaces(query, signal) {
  const url = new URL('https://photon.komoot.io/api/')
  url.search = new URLSearchParams({
    q: query,
    lat: String(mapStart[0]),
    lon: String(mapStart[1]),
    limit: '5',
    lang: 'default',
  }).toString()

  const response = await fetchPlaceResponse(url, signal)
  if (!response.ok) throw new Error(`Photon returned HTTP ${response.status}`)

  const { features } = await response.json()
  const places = new Map()
  for (const { geometry, properties } of features) {
    if (geometry?.type !== 'Point') continue
    const [lon, lat] = geometry.coordinates
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue

    const { name, street, housenumber, postcode, city, district, state, country, osm_type, osm_id } = properties
    const address = [street, housenumber].filter(Boolean).join(' ')
    const label = name || address || city || district || state || country
    const id = `${osm_type}:${osm_id}`
    if (!label || places.has(id)) continue

    const locality = [postcode, city || district || state].filter(part => part && part !== label).join(' ')
    const description = [...new Set([address, locality, country])]
      .filter(part => part && part !== label)
      .join(', ')

    places.set(id, { id, label, description, position: [lat, lon] })
  }
  return [...places.values()]
}
