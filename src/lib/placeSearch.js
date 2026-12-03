export const mapStart = [45.4698, 9.1864]

export const mapPlaces = [
  { id: 'duomo', label: 'Duomo di Milano', position: [45.4641669, 9.1916121] },
  { id: 'castello', label: 'Castello Sforzesco', position: [45.4703009, 9.1780912] },
  { id: 'arco', label: 'Arco della Pace', position: [45.4756927, 9.1724257] },
]

export async function searchPlaces(query, signal) {
  const url = new URL('https://photon.komoot.io/api/')
  url.search = new URLSearchParams({
    q: query,
    lat: String(mapStart[0]),
    lon: String(mapStart[1]),
    limit: '5',
    lang: 'default',
  }).toString()

  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Photon returned HTTP ${response.status}`)

  const { features } = await response.json()
  const places = new Map()
  for (const { geometry, properties } of features) {
    if (geometry?.type !== 'Point') continue
    const [lon, lat] = geometry.coordinates
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue

    const { name, street, housenumber, city, district, state, country, osm_type, osm_id } = properties
    const address = [street, housenumber].filter(Boolean).join(' ')
    const label = name || address || city || district || state || country
    const id = `${osm_type}:${osm_id}`
    if (!label || places.has(id)) continue

    const description = [...new Set([address, city || district || state, country])]
      .filter(part => part && part !== label)
      .join(', ')

    places.set(id, { id, label, description, position: [lat, lon] })
  }
  return [...places.values()]
}
