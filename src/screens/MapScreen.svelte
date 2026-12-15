<script>
  import { onDestroy, onMount, tick } from 'svelte'
  import LiveHeader from '../components/LiveHeader.svelte'
  import SearchField from '../components/SearchField.svelte'
  import { mapPlaces, searchLocalPlaces, searchPlaces } from '../lib/placeSearch.js'

  const mapView = import('../lib/MapView.svelte')
  let { onGlassMapChange } = $props()

  let query = $state('')
  let results = $state(mapPlaces)
  let selected = $state(null)
  let searchStatus = $state('')
  let pending = $state(false)
  let expanded = $state(false)
  let dragOffset = 0
  let dragging = $state(false)
  let headerHeight = $state(0)
  let request
  let mapScreen
  let mapTools
  let mapRegion = $state()
  let panelViewport
  let placesPanel
  let panelToggle
  let setDragOffset
  let dragStart
  let suppressClick = false

  onMount(() => {
    const panel = placesPanel
    let active = true
    let ctx
    setDragOffset = offset => panel.style.setProperty('--drag-offset', `${offset}px`)

    import('../lib/gsap.js').then(({ gsap }) => {
      if (!active) return
      ctx = gsap.context(() => {
        setDragOffset = gsap.quickSetter(panel, '--drag-offset', 'px')
      })
    }).catch(() => {
      // The panel keeps using the direct setter if the animation chunk fails to load.
    })

    return () => {
      active = false
      ctx?.revert()
      panel.style.removeProperty('--drag-offset')
    }
  })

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

  async function selectPlace(place, moveFocus = false) {
    if (moveFocus) expanded = false
    selected = { ...place }

    if (moveFocus) {
      await tick()
      const target = mapRegion?.querySelector('.maplibregl-canvas') ?? panelToggle
      target?.focus({ preventScroll: true })
    }
  }

  function getMapInsets() {
    const height = mapScreen.clientHeight
    const coveredBottom = height - panelViewport.offsetTop - (expanded ? 0 : panelViewport.clientHeight - panelToggle.offsetHeight)
    const top = Math.min(mapTools.offsetHeight + 74, height / 2)
    const bottom = Math.min(coveredBottom + 16, height - top - Math.min(80, height / 2))
    return { top, right: 32, bottom, left: 32 }
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    suppressClick = false
    dragStart = { id: event.pointerId, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event) {
    if (dragStart?.id !== event.pointerId) return
    dragOffset = event.clientY - dragStart.y
    dragging ||= Math.abs(dragOffset) > 6
    if (dragging) setDragOffset(dragOffset)
  }

  function finishDrag(event) {
    if (dragStart?.id !== event.pointerId) return
    suppressClick = dragging
    if (event.type === 'pointerup' && Math.abs(dragOffset) >= 24) expanded = dragOffset < 0
    dragStart = null
    dragging = false
    dragOffset = 0
    setDragOffset(0)
  }

  function togglePanel(event) {
    if (event.detail === 0 || !suppressClick) expanded = !expanded
    suppressClick = false
  }

  function closePanelOnEscape(event) {
    if (event.key !== 'Escape' || !expanded || !panelViewport?.contains(document.activeElement)) return
    expanded = false
    panelToggle.focus()
  }

  async function submitSearch() {
    const term = query.trim()
    if (!term || pending) return

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)
    request = controller
    pending = true
    expanded = true
    results = []
    searchStatus = 'Ricerca in corso…'

    try {
      const matches = await searchPlaces(term, controller.signal)
      if (request !== controller) return
      results = matches
      searchStatus = matches.length > 0 ? '' : 'Nessun luogo trovato.'
      if (matches.length > 0) selectPlace(matches[0])
    } catch {
      if (request !== controller) return
      results = searchLocalPlaces(term)
      searchStatus = results.length
        ? 'Ricerca online non disponibile. Risultati dai luoghi salvati.'
        : 'Ricerca online non disponibile. Riprova tra poco.'
      if (results.length) selectPlace(results[0])
    } finally {
      clearTimeout(timeout)
      if (request === controller) {
        request = null
        pending = false
      }
    }
  }
</script>

<svelte:window onkeydown={closePanelOnEscape} />

<div class="map-screen" bind:this={mapScreen} data-node-id="44:542" class:expanded class:dragging style:--map-header="{headerHeight}px">
  <div class="map-tools" bind:this={mapTools} bind:offsetHeight={headerHeight}>
    <LiveHeader title="Dove andiamo oggi?" section="mappa" />
    <div class="map-search">
      <SearchField
        bind:value={() => query, updateQuery}
        placeholder="cerca un luogo"
        label="Cerca un luogo sulla mappa"
        submitLabel="Cerca sulla mappa"
        {pending}
        onSubmit={submitSearch}
        nodeIds={{ container: '44:866', field: '44:847', input: '44:848' }}
      />
    </div>
  </div>

  <div class="map-region" bind:this={mapRegion}>
    {#await mapView}
      <p class="map-placeholder" role="status">Caricamento mappa…</p>
    {:then { default: MapView }}
      <MapView
        place={selected}
        placesExpanded={expanded}
        mapClip={mapRegion}
        {getMapInsets}
        {onGlassMapChange}
        onPinOpen={() => (expanded = false)}
      />
    {:catch}
      <p class="map-placeholder" role="status">Impossibile caricare la mappa. Riprova tra poco.</p>
    {/await}
  </div>

  <div class="panel-viewport" bind:this={panelViewport}>
    <section class="places-panel" bind:this={placesPanel} aria-labelledby="map-results">
      <h2 id="map-results">
        <button
          class="panel-toggle"
          type="button"
          bind:this={panelToggle}
          aria-expanded={expanded}
          aria-controls="map-places"
          onclick={togglePanel}
          onpointerdown={startDrag}
          onpointermove={moveDrag}
          onpointerup={finishDrag}
          onpointercancel={finishDrag}
          onlostpointercapture={finishDrag}
        >Piazze Opinia</button>
      </h2>
      <div id="map-places" class="places-content" inert={!expanded}>
        {#if searchStatus}
          <p class="empty" role="status">{searchStatus}</p>
        {/if}
        {#if results.length}
          <ul class="places">
            {#each results as place (place.id)}
              <li>
                <button type="button" class="place bubble" aria-current={selected?.id === place.id ? 'location' : undefined} onclick={() => selectPlace(place, true)}>
                  <span>{place.label}</span>
                  {#if place.description}
                    <span class="place-description">{place.description}</span>
                  {/if}
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      </div>
    </section>
  </div>
</div>

<style>
  .map-screen {
    position: relative;
    isolation: isolate;
    block-size: 100dvh;
    overflow: clip;
    color: var(--app-text);
    --sheet-dock: calc(var(--navbar-height) + var(--navbar-bottom) + var(--spacing-xs));
    --sheet-handle-size: 58px;
    --sheet-size: max(var(--sheet-handle-size), min(46dvh, 320px, 100dvh - var(--sheet-dock) - var(--map-header) - var(--spacing-s)));
    --sheet-motion: 280ms cubic-bezier(0.2, 0, 0, 1);
    --sheet-offset: calc(var(--sheet-size) - var(--sheet-handle-size));
  }

  .expanded {
    --sheet-offset: 0px;
  }

  /* Align the sheet and the area behind the tabs to the same viewport. */
  .map-screen,
  .places-panel {
    background-image: var(--app-background-image);
    background-position: center bottom;
    background-size: 100vw 100dvh;
  }

  .map-region {
    position: absolute;
    inset: 0 0 var(--sheet-dock);
    isolation: isolate;
    overflow: clip;
  }

  .map-tools {
    position: absolute;
    inset: 0 0 auto;
    z-index: 1;
    padding-block-start: env(safe-area-inset-top);
    border-end-start-radius: var(--spacing-xl);
    border-end-end-radius: var(--spacing-xl);
    background-color: var(--app-background);
    background-image: var(--app-background-image);
    background-size: 100% 100dvh;
  }

  .map-tools > :global(.live-header),
  .map-search {
    box-sizing: border-box;
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
  }

  .map-tools > :global(.live-header) {
    padding-block-end: var(--spacing-xs);
  }

  .map-search {
    --app-disabled: var(--app-secondary);
    padding: var(--spacing-xs) var(--spacing-m) 0;
  }

  .map-placeholder {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    block-size: 100%;
    padding: var(--spacing-m);
    background: var(--app-card);
    text-align: center;
  }

  .panel-viewport {
    position: absolute;
    inset-inline: 0;
    inset-block-end: var(--sheet-dock);
    inline-size: min(100%, 520px);
    block-size: var(--sheet-size);
    margin-inline: auto;
    overflow: clip;
    pointer-events: none;
  }

  .places-panel {
    --panel-shift: clamp(0px, var(--sheet-offset) + var(--drag-offset, 0px), var(--sheet-size) - var(--sheet-handle-size));
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    box-sizing: border-box;
    block-size: 100%;
    border-radius: var(--spacing-m) var(--spacing-m) 0 0;
    background-position: center calc(100% + var(--sheet-dock) - var(--panel-shift));
    font-size: var(--font-size-2);
    pointer-events: auto;
    translate: 0 var(--panel-shift);
    transition: translate var(--sheet-motion), background-position var(--sheet-motion);
  }

  .dragging .places-panel {
    transition: none;
  }

  h2,
  p {
    margin: 0;
  }

  h2 {
    font-size: var(--font-size-3);
    font-weight: var(--font-weight-bold-css);
  }

  .panel-toggle {
    display: grid;
    justify-items: center;
    align-content: center;
    gap: var(--spacing-xs);
    inline-size: 100%;
    min-block-size: var(--sheet-handle-size);
    padding: var(--spacing-s) var(--spacing-m) var(--spacing-xs);
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
    touch-action: none;
    user-select: none;
    cursor: grab;
  }

  .panel-toggle::before {
    content: '';
    inline-size: var(--spacing-xl);
    block-size: var(--spacing-xxs);
    border-radius: var(--radius-pill);
    background: var(--app-secondary);
  }

  .places-content {
    overflow-y: auto;
    overscroll-behavior-y: contain;
    padding: var(--spacing-xs) var(--spacing-m) var(--spacing-s);
  }

  .places {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .place {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    inline-size: 100%;
    padding: var(--spacing-xl) var(--spacing-m);
    border: 0;
    border-radius: var(--radius-pill);
    color: inherit;
    font: inherit;
    font-weight: var(--font-weight-light-css);
    text-align: start;
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  .place:focus-visible,
  .panel-toggle:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .place-description {
    font-size: var(--font-size-1);
  }

  .empty {
    margin-block-start: var(--spacing-xs);
  }

  @media (prefers-reduced-motion: reduce) {
    .map-screen {
      --sheet-motion: 0ms;
    }
  }
</style>
