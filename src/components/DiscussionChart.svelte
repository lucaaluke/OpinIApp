<script module>
  // Each pair is the article number and the number of dots in its stack.
  const groups = [
    {
      name: 'Fondamentali',
      columns: [[1, 7], [7, 2], [8, 3], [9, 5], [10, 9], [11, 1]],
    },
    {
      name: 'Civili',
      columns: [
        [13, 3], [14, 3], [15, 4], [16, 1], [17, 3], [18, 3], [19, 2],
        [20, 4], [21, 6], [22, 1], [24, 2], [25, 1], [27, 1],
      ],
    },
    {
      name: 'Etico-sociali',
      columns: [[29, 4], [30, 2], [31, 1], [32, 5], [34, 6]],
    },
    {
      name: 'Economici',
      columns: [[36, 3], [37, 7], [39, 1], [40, 10], [41, 1], [43, 4], [44, 2], [45, 3]],
    },
    {
      name: 'Politici',
      columns: [[50, 3], [51, 5], [52, 1]],
    },
  ]

  // The columns and the divider share a centre below the visible chart.
  const centreY = 700
  const spread = 30
  const sectorAngle = spread + 6 // Leave a gap between categories at the rim.
  const dividerRadius = centreY - 174
  const dividerHalfWidth = 168
  const dividerEndY = centreY - Math.sqrt(dividerRadius ** 2 - dividerHalfWidth ** 2)

  // Keep the original taper and a common baseline across all five charts.
  const shortRows = [8.007, 7.473, 6.939, 6.406, 5.872, 5.338]
  const tallRows = [8.007, 7.26, 6.512, 5.765, 5.018, 4.27, 3.523, 2.847, 2.847, 2.847]

  function dots(count) {
    const rows = count > shortRows.length ? tallRows : shortRows
    const violetRows = count >= 6 ? 3 : 1
    let bottom = 140
    return rows.slice(0, count).map((size, index) => {
      const depth = count - index - 1
      const color = depth === 0 ? 'blue' : depth <= violetRows ? 'violet' : 'lilac'
      const radius = size * 1.1
      const y = bottom - radius
      bottom = y - radius - 2
      return { radius, y, color }
    })
  }
</script>

<script>
  import { prefersReducedMotion } from 'svelte/motion'
  import LiveIcon from './LiveIcon.svelte'
  import chevron from '../assets/live/chevron.svg'

  let track
  let position = $state(0)
  let active = $derived(Math.round(position))
  let rotation = $derived(-sectorAngle * (prefersReducedMotion.current ? active : position))
  let drag = $state(null)

  function syncCategory() {
    const width = track.getBoundingClientRect().width
    if (width) position = Math.max(0, Math.min(track.scrollLeft / width, groups.length - 1))
  }

  function goTo(index) {
    track.scrollTo({ left: index * track.getBoundingClientRect().width })
  }

  // Touch and trackpad scrolling use the browser's native scroll snap.
  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    track.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft, index: active }
  }

  function moveDrag(event) {
    if (drag?.id !== event.pointerId) return
    track.scrollTo({ left: drag.left + drag.x - event.clientX, behavior: 'instant' })
  }

  function endDrag(event) {
    if (drag?.id !== event.pointerId) return
    const distance = drag.x - event.clientX
    const step = event.type === 'pointerup' && Math.abs(distance) > track.clientWidth * 0.15
      ? Math.sign(distance) : 0
    const target = drag.index + step
    drag = null
    goTo(target)
  }
</script>

<figure data-node-id="6683:405" aria-label="Discussione sugli articoli della Costituzione per categoria">
  <div class="wheel">
    <svg viewBox="-177 0 354 204" role="img" aria-label={groups[active].name}>
      <desc>{groups[active].columns.map(([number, count]) => `Articolo ${number}: ${count} ${count === 1 ? 'punto' : 'punti'}`).join(', ')}</desc>
      <g transform={`rotate(${rotation} 0 ${centreY})`}>
        {#each groups as group, index (group.name)}
          {@const step = spread / group.columns.length}
          {#each group.columns as [article, count], column (article)}
            {@const angle = (column + 0.5) * step - spread / 2}
            <g transform={`rotate(${index * sectorAngle + angle} 0 ${centreY})`}>
              <line y1="4" y2="140" stroke="currentColor" stroke-opacity="0.12" />
              {#each dots(count) as dot}
                <circle class={dot.color} cy={dot.y} r={dot.radius} />
              {/each}
              <text y="158" transform={`rotate(${-angle} 0 158)`}>{article}</text>
            </g>
          {/each}
        {/each}
      </g>
      <path
        d={`M ${-dividerHalfWidth} ${dividerEndY} A ${dividerRadius} ${dividerRadius} 0 0 1 ${dividerHalfWidth} ${dividerEndY}`}
        fill="none"
        stroke="var(--neutral-700)"
      />
    </svg>
    <!-- Native scroll supplies momentum and snap positions for the fixed SVG. -->
    <div
      class="track"
      role="group"
      aria-label="Scorri tra le categorie"
      class:dragging={drag !== null}
      bind:this={track}
      onscroll={syncCategory}
      onpointerdown={startDrag}
      onpointermove={moveDrag}
      onpointerup={endDrag}
      onpointercancel={endDrag}
    >
      {#each groups as group (group.name)}
        <span aria-hidden="true"></span>
      {/each}
    </div>
  </div>
  <figcaption>
    <button type="button" aria-label="Categoria precedente" disabled={active === 0} onclick={() => goTo(active - 1)}>
      <LiveIcon asset={chevron} width="16px" height="9px" />
    </button>
    <div class="category" aria-live="polite" aria-atomic="true">
      {groups[active].name}
      <span class="pagination" aria-hidden="true">
        {#each groups as group, index (group.name)}
          <span class:current={index === active}></span>
        {/each}
      </span>
    </div>
    <button type="button" aria-label="Categoria successiva" disabled={active === groups.length - 1} onclick={() => goTo(active + 1)}>
      <LiveIcon asset={chevron} width="16px" height="9px" />
    </button>
  </figcaption>
</figure>

<style>
  figure {
    margin: 0 var(--spacing-m);
  }

  .wheel {
    position: relative;
  }

  svg {
    display: block;
    inline-size: 100%;
    overflow: hidden;
  }

  .track {
    position: absolute;
    inset: 0;
    display: flex;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    user-select: none;
    cursor: grab;
  }

  .track::-webkit-scrollbar {
    display: none;
  }

  .dragging {
    scroll-snap-type: none;
    cursor: grabbing;
  }

  .track span {
    flex: 0 0 100%;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .blue { fill: var(--color2); }
  .violet { fill: var(--color3); }
  .lilac { fill: var(--color4); }

  text {
    fill: var(--app-secondary);
    font-size: var(--font-size-1);
    text-anchor: middle;
    dominant-baseline: central;
  }

  figcaption {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  button {
    display: grid;
    place-items: center;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    background: transparent;
    border: 0;
    border-radius: 50%;
    color: var(--app-action);
    cursor: pointer;
  }

  button:disabled {
    color: var(--app-disabled);
    cursor: default;
  }

  button:first-child :global(.live-icon) { rotate: -90deg; }
  button:last-child :global(.live-icon) { rotate: 90deg; }

  .category {
    position: relative;
    display: flex;
    justify-content: center;
    font-weight: var(--font-weight-bold-css);
    translate: 0 -8px;
  }

  .pagination {
    position: absolute;
    inset-block-start: calc(100% + var(--spacing-xs));
    display: flex;
    gap: var(--spacing-xxs);
  }

  .pagination span {
    inline-size: 6px;
    block-size: 6px;
    border-radius: var(--radius-pill);
    background: var(--neutral-700);
  }

  .pagination .current {
    inline-size: var(--spacing-s);
    background: var(--app-action);
  }

  @media (prefers-reduced-motion: no-preference) {
    .track {
      scroll-behavior: smooth;
    }

    .pagination span {
      transition: inline-size 180ms ease, background 180ms ease;
    }
  }
</style>
