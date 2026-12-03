<script>
  import ScreenBackLink from '../components/ScreenBackLink.svelte'

  let { backHref } = $props()
</script>

<div class="settings-screen">
  <header>
    <ScreenBackLink href={backHref} label="Torna indietro" />
  </header>
  <h1 class="settings-heading" tabindex="-1">Impostazioni</h1>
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

  .settings-heading {
    margin: 0;
    color: var(--app-text);
    font-size: var(--font-size-5);
    font-weight: var(--font-weight-bold-css);
    text-align: center;
  }
</style>
