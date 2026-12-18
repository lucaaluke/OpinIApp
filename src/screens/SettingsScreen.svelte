<script>
  import LiveIcon from '../components/LiveIcon.svelte'
  import ScreenBackLink from '../components/ScreenBackLink.svelte'
  import moon from '../assets/live/moon.svg'
  import history from '../assets/me/history.svg'
  import { getTheme } from '../lib/theme.js'

  let { backHref } = $props()
  const theme = getTheme()
</script>

<div class="settings-screen">
  <header>
    <ScreenBackLink href={backHref} label="Torna indietro" />
  </header>
  <div class="settings-content">
    <h1 class="settings-heading" tabindex="-1">Impostazioni</h1>
    <button class="theme-setting" type="button" aria-label="Tema scuro" aria-pressed={theme.dark} onclick={theme.toggle}>
      <LiveIcon asset={moon} width="17.3333px" height="17.3331px" />
    </button>
    <a class="history-link" href="#cronologia" aria-label="Cronologia provvedimenti">
      <LiveIcon asset={history} width="20px" />
    </a>
  </div>
</div>

<style>
  .settings-screen {
    position: relative;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    max-inline-size: var(--app-layout-width);
    min-block-size: 100dvh;
    margin-inline: auto;
    padding: var(--spacing-m);
  }

  header {
    position: absolute;
    inset-block-start: var(--spacing-m);
    inset-inline-start: var(--spacing-m);
  }

  .settings-content {
    display: grid;
    justify-items: center;
    gap: var(--spacing-m);
    inline-size: 100%;
  }

  .settings-heading {
    margin: 0;
    font-size: var(--font-size-5);
    text-align: center;
  }

  .history-link,
  .theme-setting {
    display: grid;
    place-items: center;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: var(--app-text);
    cursor: pointer;
  }

  .theme-setting[aria-pressed='true'] {
    color: var(--app-accent);
  }

  .history-link:focus-visible,
  .theme-setting:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }
</style>
