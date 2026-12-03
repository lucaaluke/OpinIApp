<script>
  import LiveIcon from './LiveIcon.svelte'
  import updates from '../assets/live/updates.svg'
  import user from '../assets/live/user.svg'
  import mapPin from '../assets/live/map-pin.svg'

  const tabs = [
    { label: 'Aggiornamenti', asset: updates, width: '20.9669px', height: '23.3333px', current: true, id: '21:2110' },
    { label: 'Me', asset: user, width: '21.6049px', height: '24.1539px', id: '21:2119' },
    { label: 'Mappa', asset: mapPin, width: '18.5926px', height: '23.3373px', id: '21:2127' },
  ]
</script>

<nav class="navbar-dock" data-node-id="21:2108" aria-label="Sezioni dell’app">
  <ul class="navbar" data-node-id="21:2109">
    {#each tabs as tab (tab.label)}
      <li class:current={tab.current} data-node-id={tab.id} aria-current={tab.current ? 'page' : undefined}>
        <LiveIcon asset={tab.asset} width={tab.width} height={tab.height} />
        <span>{tab.label}</span>
      </li>
    {/each}
  </ul>
</nav>

<style>
  .navbar-dock {
    position: sticky;
    inset-block-end: 0;
    z-index: 1;
    padding-inline: var(--spacing-m);
    padding-block-end: max(
      clamp(var(--spacing-s), 6dvh, var(--spacing-xxl)),
      env(safe-area-inset-bottom)
    );
  }

  .navbar {
    display: grid;
    grid-template-columns: minmax(max-content, 128px) repeat(2, minmax(0, 1fr));
    align-items: center;
    box-sizing: border-box;
    min-block-size: 80px;
    margin: 0;
    padding: var(--spacing-xxs) var(--spacing-xs);
    border: var(--border-width) solid color-mix(in srgb, var(--neutral-100) 65%, transparent);
    border-radius: var(--radius-pill);
    background-color: color-mix(in srgb, var(--200) 25%, transparent);
    backdrop-filter: blur(var(--spacing-xxs));
    list-style: none;
  }

  li {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    gap: var(--spacing-xxs);
    min-block-size: 70px;
    color: var(--600);
    font-size: var(--font-size-1);
    font-weight: var(--font-weight-light-css);
  }

  .current {
    border-radius: var(--radius-pill);
    background-color: var(--700);
    color: var(--neutral-100);
  }
</style>
