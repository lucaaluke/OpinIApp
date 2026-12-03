<script>
  import { onDestroy } from 'svelte'
  import LiveHeader from '../components/LiveHeader.svelte'
  import SearchField from '../components/SearchField.svelte'
  import { mapPlaces, searchPlaces } from '../lib/placeSearch.js'

  const mapView = import('../lib/MapView.svelte')
  let { onGlassMapChange } = $props()

  let query = $state('')
  let results = $state(mapPlaces)
  let selected = $state(null)
  let searchStatus = $state('')
  let pending = $state(false)
  let request
  let mapRegion

  onDestroy(() => {
    request?.abort()
    request = null
  })

  function updateQuery(value) {
    query = value
    if (value.trim()) return

    request?.abort()
    request = null
    pending = false
    searchStatus = ''
    results = mapPlaces
  }

  function selectPlace(place, moveFocus = false) {
    selected = place

    if (moveFocus) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      mapRegion.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'instant' : 'smooth' })
      mapRegion.querySelector('.maplibregl-canvas')?.focus({ preventScroll: true })
    }
  }

  async function submitSearch() {
    const term = query.trim()
    if (!term || pending) return

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)
    request = controller
    pending = true
    results = []
    searchStatus = 'Ricerca in corso…'

    try {
      const matches = await searchPlaces(term, controller.signal)
      if (request !== controller) return
      results = matches
      searchStatus = matches.length > 0 ? '' : 'Nessun luogo trovato.'
      if (matches.length > 0) selectPlace(matches[0])
    } catch {
      if (request === controller) searchStatus = 'Ricerca non disponibile. Riprova tra poco.'
    } finally {
      clearTimeout(timeout)
      if (request === controller) {
        request = null
        pending = false
      }
    }
  }
</script>

<div class="map-screen" data-node-id="44:542">
  <LiveHeader title="Dove andiamo oggi?" section="mappa" />

  <div class="map-content">
    <SearchField
      bind:value={() => query, updateQuery}
      placeholder="cerca un luogo"
      label="Cerca un luogo sulla mappa"
      submitLabel="Cerca sulla mappa"
      {pending}
      onSubmit={submitSearch}
      nodeIds={{ container: '44:866', field: '44:847', input: '44:848' }}
    />

    <div bind:this={mapRegion}>
      {#await mapView}
        <p class="map-placeholder" role="status">Caricamento mappa…</p>
      {:then { default: MapView }}
        <MapView place={selected} {onGlassMapChange} />
      {:catch}
        <p class="map-placeholder" role="status">Impossibile caricare la mappa. Riprova tra poco.</p>
      {/await}
    </div>

    <section class="places-panel" aria-labelledby="map-results">
      <h2 id="map-results">Piazze Opinia</h2>
      {#if searchStatus}
        <p class="empty" role="status">{searchStatus}</p>
      {:else}
        <ul class="places">
          {#each results as place (place.id)}
            <li>
              <button type="button" class="place" aria-current={selected?.id === place.id ? 'location' : undefined} onclick={() => selectPlace(place, true)}>
                <span>{place.label}</span>
                {#if place.description}
                  <span class="place-description">{place.description}</span>
                {/if}
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  </div>
</div>

<style>
  .map-screen {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
    color: var(--app-text);
  }

  .map-content {
    padding-inline: var(--spacing-m);
  }

  .map-placeholder {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    aspect-ratio: 986 / 742;
    padding: var(--spacing-m);
    border-radius: var(--spacing-xl);
    background-color: var(--app-panel);
    text-align: center;
  }

  .places-panel {
    box-sizing: border-box;
    margin-block-start: var(--spacing-s);
    padding: var(--spacing-m) var(--spacing-m) var(--spacing-s);
    border-radius: var(--spacing-xl);
    background: var(--app-panel);
    box-shadow: var(--shadow-live-panel);
    font-size: var(--font-size-2);
  }

  h2,
  p {
    margin: 0;
  }

  h2 {
    display: flex;
    align-items: center;
    min-block-size: 22px;
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-bold-css);
  }

  .places {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    margin: var(--spacing-s) 0 0;
    padding: 0;
    list-style: none;
  }

  .place {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    inline-size: 100%;
    padding: var(--spacing-s) var(--spacing-m);
    border: var(--border-width) solid var(--app-border);
    border-radius: var(--spacing-xl);
    background: var(--app-card);
    color: inherit;
    font: inherit;
    font-weight: var(--font-weight-light-css);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  .place:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .place-description {
    font-size: var(--font-size-1);
  }

  .empty {
    margin-block-start: var(--spacing-xs);
  }
</style>
