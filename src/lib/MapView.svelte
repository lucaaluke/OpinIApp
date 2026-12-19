<script module>
  import { LngLatBounds, Map as MapLibre, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
  import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
  import 'maplibre-gl/dist/maplibre-gl.css'
  import { mapPlaces, mapStart } from './placeSearch.js'

  setWorkerUrl(workerUrl)
</script>

<script>
  import { onMount, tick, untrack } from 'svelte'
  import LiveIcon from '../components/LiveIcon.svelte'
  import closeIcon from '../assets/icons/close.svg'

  const unavailable = 'Impossibile caricare la mappa. Riprova tra poco.'
  const sheetId = $props.id()
  const headingId = sheetId + '-title'
  const addressId = sheetId + '-address'

  let { place = null, placesExpanded, mapClip, onGlassMapChange, getMapInsets, onPinOpen } = $props()
  let container
  let closeButton
  let activePin
  let searchPin
  let view = $state.raw(null)
  let mapStatus = $state('Caricamento mappa…')
  let sheetPlace = $state(null)
  let sheetOpen = $state(false)

  function coordinates([lat, lon]) {
    return [lon, lat]
  }

  async function openSheet(location, pin) {
    onPinOpen()
    activePin?.setAttribute('aria-expanded', 'false')
    activePin = pin
    activePin.setAttribute('aria-expanded', 'true')
    sheetPlace = location
    sheetOpen = true
    await tick()
    if (sheetOpen) closeButton?.focus({ preventScroll: true })
  }

  function closeSheet(restoreFocus = true) {
    if (!sheetOpen) return
    sheetOpen = false
    activePin?.setAttribute('aria-expanded', 'false')
    if (restoreFocus) activePin?.focus({ preventScroll: true })
    activePin = null
  }

  function handleKeydown(event) {
    if (event.key === 'Escape' && sheetOpen) closeSheet()
  }

  function addPin(map, location) {
    const pin = document.createElement('button')
    pin.type = 'button'
    pin.className = 'map-pin'
    pin.title = location.label
    pin.setAttribute('role', 'button')
    pin.setAttribute('aria-label', location.label)
    pin.setAttribute('aria-expanded', 'false')
    pin.setAttribute('aria-controls', sheetId)
    pin.addEventListener('click', () => openSheet(location, pin))
    return new Marker({ element: pin, anchor: 'bottom' })
      .setLngLat(coordinates(location.position))
      .addTo(map)
  }

  onMount(() => {
    let map
    let resize

    try {
      map = new MapLibre({
        container,
        style: 'https://tiles.openfreemap.org/styles/positron',
        center: coordinates(mapStart),
        zoom: 13,
        scrollZoom: false,
        // Keep the frame available for the navigation bar’s glass effect.
        canvasContextAttributes: { preserveDrawingBuffer: true },
        locale: {
          'Map.Title': 'Mappa interattiva di Milano',
          'NavigationControl.ZoomIn': 'Ingrandisci',
          'NavigationControl.ZoomOut': 'Riduci',
          'AttributionControl.ToggleAttribution': 'Mostra attribuzioni',
        },
      })

      // MapLibre starts its compact attribution control expanded.
      const attribution = container.querySelector('details.maplibregl-ctrl-attrib.maplibregl-compact')
      if (attribution) {
        attribution.classList.remove('maplibregl-compact-show')
        attribution.removeAttribute('open')
      }

      let loaded = false
      map.on('error', () => { if (!loaded) mapStatus = unavailable })
      map.once('load', () => {
        loaded = true
        mapStatus = ''
        onGlassMapChange?.({ map, clip: mapClip })
      })
      map.addControl(new NavigationControl({ showCompass: false }), 'top-right')

      const bounds = new LngLatBounds()
      for (const location of mapPlaces) {
        addPin(map, location)
        bounds.extend(coordinates(location.position))
      }

      map.fitBounds(bounds, {
        padding: getMapInsets(),
        maxZoom: 14,
        duration: 0,
      })
      resize = new ResizeObserver(() => map.resize())
      resize.observe(container)
      view = map
    } catch {
      mapStatus = unavailable
    }

    return () => {
      onGlassMapChange?.(null)
      resize?.disconnect()
      map?.remove()
    }
  })

  $effect(() => {
    if (placesExpanded) untrack(() => closeSheet(false))
  })

  $effect(() => {
    const map = view
    const location = place
    if (!map || !location) return

    untrack(() => closeSheet(false))
    searchPin?.remove()
    const alreadyPinned = mapPlaces.some(pin => pin.label === location.label
      && pin.position.every((value, i) => value === location.position[i]))
    searchPin = alreadyPinned ? null : addPin(map, location)
    const center = coordinates(location.position)
    const { top, bottom } = untrack(getMapInsets)
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && map.getBounds().contains(center)
    map.easeTo({ center, zoom: 16, offset: [0, (top - bottom) / 2], duration: animate ? 300 : 0 })
  })
</script>

<svelte:window onkeydown={handleKeydown} />

<figure class="map-preview" data-node-id="44:658">
  <div bind:this={container} class="map-canvas" role="region" aria-label="Mappa interattiva"></div>
  {#if mapStatus}
    <p class="map-status bubble" role="status">{mapStatus}</p>
  {/if}
</figure>

<div class="sheet-dock">
  <div
    id={sheetId}
    class="place-sheet bubble"
    class:open={sheetOpen}
    role="dialog"
    aria-labelledby={headingId}
    aria-describedby={sheetPlace?.description ? addressId : undefined}
    inert={!sheetOpen}
  >
    <div class="place-info">
      <h2 id={headingId}>{sheetPlace?.label ?? ''}</h2>
      {#if sheetPlace?.description}
        <p id={addressId}>{sheetPlace.description}</p>
      {/if}
    </div>
    <button type="button" class="close" bind:this={closeButton} aria-label="Chiudi" onclick={() => closeSheet()}>
      <LiveIcon asset={closeIcon} width="16.7072px" height="16.7071px" />
    </button>
  </div>
</div>

<style>
  .map-preview {
    position: relative;
    isolation: isolate;
    block-size: 100dvh;
    margin: 0;
    overflow: clip;
    background: var(--app-card);
  }

  .map-canvas {
    inline-size: 100%;
    block-size: 100%;
    color: var(--neutral-b);
    font-family: var(--font-family-base);
  }

  .map-canvas :global(.maplibregl-ctrl-top-right),
  .map-canvas :global(.maplibregl-ctrl-bottom-right) {
    inset-block: calc(var(--map-header) + var(--spacing-s)) auto;
    max-inline-size: 100%;
  }

  .map-canvas :global(.maplibregl-ctrl-top-right .maplibregl-ctrl) {
    margin: 0 var(--spacing-s) 0 0;
    border-radius: var(--radius-pill);
    background: var(--neutral-100);
    box-shadow: var(--shadow-live-panel);
  }

  .map-canvas :global(.maplibregl-ctrl-group button) {
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    border: 0;
    background-color: transparent;
    color: var(--neutral-b);
  }

  .map-canvas :global(.maplibregl-ctrl-group button:not(:disabled):is(:hover, :active)) {
    background-color: transparent;
  }

  .map-canvas :global(.maplibregl-ctrl-group button:focus-visible) {
    border-radius: var(--radius-pill);
    box-shadow: none;
    outline: var(--border-width) solid var(--500);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .map-canvas :global(.maplibregl-ctrl-zoom-in) {
    --zoom-icon: url('../assets/icons/plus.svg');
  }

  .map-canvas :global(.maplibregl-ctrl-zoom-out) {
    --zoom-icon: url('../assets/icons/minus.svg');
  }

  .map-canvas :global(.maplibregl-ctrl-group .maplibregl-ctrl-icon) {
    position: relative;
    background-image: none;
  }

  .map-canvas :global(.maplibregl-ctrl-group .maplibregl-ctrl-icon)::before {
    content: "";
    position: absolute;
    inset: 50% auto auto 50%;
    /* Fit the diagonal artwork to the small icon grid after rotation. */
    inline-size: calc(var(--icon-size-s) / 1.4142135623730951);
    aspect-ratio: 1;
    translate: -50% -50%;
    rotate: -45deg;
    background-color: currentColor;
    mask: var(--zoom-icon) center / contain no-repeat;
  }

  .map-canvas :global(.maplibregl-ctrl-bottom-right) {
    inset-inline: var(--spacing-s) auto;
  }

  .map-canvas :global(.maplibregl-ctrl-attrib) {
    box-sizing: border-box;
    float: left;
    max-inline-size: min(360px, calc(100vw - 3 * var(--spacing-s) - var(--touch-target-min)));
    margin: 0;
    border-radius: var(--spacing-xs);
    background-color: var(--neutral-100);
  }

  .map-canvas :global(.maplibregl-ctrl-attrib a) {
    color: var(--neutral-b);
  }

  .map-canvas :global(.map-pin) {
    box-sizing: border-box;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    cursor: pointer;
    touch-action: manipulation;
  }

  .map-canvas :global(.map-pin)::after {
    content: "";
    position: absolute;
    inset-inline-start: 50%;
    inset-block-end: 0;
    translate: -50% 0;
    inline-size: 15px;
    block-size: 18.7174px;
    background-color: var(--600);
    mask: url('../assets/icons/map-marker.svg') center / contain no-repeat;
  }

  .map-canvas :global(.map-pin:focus-visible) {
    outline: var(--border-width) solid var(--600);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  /* The map tiles stay light in both themes. */
  :global([data-theme='dark']) .map-status,
  :global([data-theme='dark']) .place-sheet {
    --frost-base: color-mix(in srgb, var(--neutral-b) 68%, transparent);
  }

  .map-status {
    position: absolute;
    inset-block-start: calc(var(--map-header) + var(--spacing-xl));
    inset-inline: max(var(--spacing-m), (100% - var(--app-layout-width)) / 2);
    inset-inline-end: max(var(--spacing-m) + var(--touch-target-min), (100% - var(--app-layout-width)) / 2);
    z-index: 1;
    margin: 0;
    padding: var(--spacing-s) var(--spacing-xs);
    border-radius: var(--spacing-s);
    text-align: center;
    pointer-events: none;
  }

  .sheet-dock {
    position: absolute;
    inset-inline: 0;
    inset-block-end: calc(var(--sheet-handle-size) + var(--spacing-xs));
    z-index: 1;
    box-sizing: border-box;
    inline-size: min(100%, var(--app-layout-width));
    margin-inline: auto;
    padding-inline: var(--spacing-m);
    pointer-events: none;
  }

  .place-sheet {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-s);
    box-sizing: border-box;
    padding: var(--spacing-l) var(--spacing-m);
    opacity: 0;
    translate: 0 var(--spacing-l);
    visibility: hidden;
    transition:
      translate 280ms cubic-bezier(0.2, 0, 0, 1),
      opacity 200ms ease,
      visibility 280ms;
  }

  .place-sheet.open {
    opacity: 1;
    translate: 0 0;
    visibility: visible;
    pointer-events: auto;
  }

  .place-info {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  h2 {
    margin: 0;
    font-size: var(--font-size-3);
  }

  .place-info p {
    margin: var(--spacing-xs) 0 0;
    font-size: var(--font-size-1);
  }

  .close {
    display: grid;
    place-items: center;
    flex: none;
    min-inline-size: var(--touch-target-min);
    min-block-size: var(--touch-target-min);
    padding: 0;
    border: var(--border-width) solid var(--app-action);
    border-radius: var(--radius-pill);
    background: var(--app-card);
    color: var(--app-link);
    font: inherit;
    cursor: pointer;
  }

  .close:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  @media (prefers-reduced-motion: reduce) {
    .place-sheet {
      transition: none;
    }
  }
</style>
