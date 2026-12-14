<script>
  import LiveIcon from './LiveIcon.svelte'
  import updates from '../assets/icons/nav-document.svg'
  import user from '../assets/icons/nav-user.svg'
  import mapPin from '../assets/icons/nav-map.svg'
  import { attachNavbarGlass } from '../lib/navbarGlass.js'

  let { active = 'aggiornamenti', map = null } = $props()
  let bar = $state()
  let canvas = $state()

  $effect(() => {
    if (map && bar && canvas) return attachNavbarGlass(bar, canvas, map)
  })
  const tabs = [
    { key: 'aggiornamenti', label: 'Aggiornamenti', icon: updates, width: '20.9669px', height: '23.3333px', ids: ['21:2110', '41:214', '44:602', '44:1136', '44:1225'] },
    { key: 'me', label: 'Me', icon: user, width: '21.6049px', height: '24.1539px', ids: ['21:2119', '41:223', '44:611', '44:1145', '44:1234'] },
    { key: 'mappa', label: 'Mappa', icon: mapPin, width: '18.5926px', height: '23.3373px', ids: ['21:2127', '41:231', '44:619', '44:1153', '44:1242'] },
  ]
  const navIds = ['21:2108', '41:211', '44:599', '44:1133', '44:1222']
  const barIds = ['21:2109', '41:212', '44:600', '44:1134', '44:1223']
  const subpageIndex = { opinioni: 3, cronologia: 4 }
  let selectedIndex = $derived(tabs.findIndex(tab => tab.key === active))
  let frameIndex = $derived(subpageIndex[active] ?? selectedIndex)
</script>

<nav class="navbar-dock" data-node-id={navIds[frameIndex]} aria-label="Sezioni dell’app">
  <div class="navbar-glass" bind:this={bar}>
    <canvas class="glass-refraction" bind:this={canvas} aria-hidden="true" hidden></canvas>
    <ul class="navbar" class:no-selection={selectedIndex < 0} class:middle-selection={selectedIndex === 1} class:end-selection={selectedIndex === 2} data-node-id={barIds[frameIndex]}>
      {#each tabs as tab (tab.label)}
        <li data-node-id={tab.ids[frameIndex]}>
          <a class="tab" class:current={active === tab.key} href={'#' + tab.key} aria-current={active === tab.key ? 'page' : undefined}>
            <span class="tab-icon">
              <LiveIcon asset={tab.icon} width={tab.width} height={tab.height} />
            </span>
            <span>{tab.label}</span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</nav>

<style>
  .navbar-dock {
    position: fixed;
    inset-inline: 0;
    inset-block-end: var(--navbar-bottom);
    z-index: 1;
    box-sizing: border-box;
    inline-size: min(100%, var(--app-layout-width));
    margin-inline: auto;
    padding-inline: var(--spacing-m);
  }

  .navbar-glass {
    position: relative;
    container-type: inline-size;
    border-radius: var(--radius-pill);
    background-color: var(--200);
    box-shadow: 0 var(--spacing-xxs) var(--spacing-s) color-mix(in srgb, var(--neutral-b) 16%, transparent);
  }

  @supports ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
    .navbar-glass {
      background-color: var(--app-nav-background);
      -webkit-backdrop-filter: blur(5px);
      backdrop-filter: blur(5px);
    }
  }

  .navbar-glass::after {
    content: "";
    position: absolute;
    pointer-events: none;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 var(--border-width) 0 color-mix(in srgb, var(--neutral-100) 78%, transparent);
  }

  .glass-refraction {
    display: block;
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    border-radius: inherit;
    pointer-events: none;
  }

  .glass-refraction[hidden] {
    visibility: hidden;
  }

  .navbar {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, var(--updates-tab-width)) repeat(2, var(--short-tab-width));
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    min-block-size: var(--navbar-height);
    margin: 0;
    padding: var(--spacing-xxs) calc(var(--tab-inset) - var(--border-width));
    border: var(--border-width) solid var(--app-nav-border);
    border-radius: var(--radius-pill);
    list-style: none;
    --updates-tab-width: 85px;
    --short-tab-width: var(--spacing-xxl);
    --tab-inset: clamp(var(--spacing-xs), 8cqw, var(--spacing-m));
    --selection-inset: 6px;
    --selection-width: 128px;
    --selection-start: var(--selection-inset);
    --selection-motion: 300ms cubic-bezier(0.2, 0, 0, 1);
  }

  .navbar::before {
    content: "";
    position: absolute;
    inset-block: var(--spacing-xxs);
    inset-inline-start: calc(-1 * var(--border-width));
    inline-size: var(--selection-width);
    border-radius: var(--radius-pill);
    background: var(--app-nav-selection-gradient);
    translate: var(--selection-start) 0;
    transition: translate var(--selection-motion), opacity var(--selection-motion);
    pointer-events: none;
  }

  .middle-selection,
  .no-selection {
    --selection-start: calc((100cqw + var(--updates-tab-width) - var(--short-tab-width) - var(--selection-width)) / 2);
  }

  .end-selection {
    --selection-width: calc(2 * (var(--tab-inset) - var(--selection-inset)) + var(--short-tab-width));
    --selection-start: calc(100cqw - var(--selection-inset) - var(--selection-width));
  }

  .no-selection::before {
    opacity: 0;
  }

  li {
    position: relative;
    grid-row: 1;
  }

  li:nth-child(1) {
    grid-column: 1;
  }

  li:nth-child(2) {
    grid-column: 2;
  }

  li:nth-child(3) {
    grid-column: 3;
  }

  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    gap: var(--spacing-xxs);
    min-block-size: calc(var(--navbar-height) - 2 * (var(--spacing-xxs) + var(--border-width)));
    color: var(--600);
    font-size: var(--font-size-1);
    font-weight: var(--font-weight-light-css);
    line-height: calc(var(--font-size-3) + var(--spacing-xxs));
    text-align: center;
    text-decoration: none;
    white-space: nowrap;
    transition: color var(--selection-motion);
  }

  .tab-icon {
    display: grid;
    place-items: center;
    inline-size: var(--icon-size-m);
    block-size: var(--icon-size-m);
  }

  .tab:focus-visible {
    border-radius: var(--radius-pill);
    outline: var(--border-width) solid var(--700);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .current {
    color: var(--neutral-100);
  }

  @media (prefers-reduced-motion: reduce) {
    .navbar {
      --selection-motion: 0ms;
    }
  }
</style>
