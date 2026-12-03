<script>
  import LiveIcon from './LiveIcon.svelte'
  import moon from '../assets/live/moon.svg'
  import settings from '../assets/live/settings.svg'
</script>

<header class="live-header" data-node-id="12:1659">
  <h1 data-node-id="12:1658">Discussione Live</h1>
  <div class="header-icons" data-node-id="44:667">
    <LiveIcon asset={moon} width="17.3333px" height="17.3331px" />
    <LiveIcon asset={settings} width="17.4971px" height="17.5px" />
  </div>
</header>

<style>
  .live-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-s);
    padding: var(--font-size-5) var(--spacing-m);
    color: var(--500);
  }

  h1 {
    margin: 0;
    font-size: var(--font-size-5);
    font-weight: var(--font-weight-bold-css);
  }

  .header-icons {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-s);
  }
</style>
