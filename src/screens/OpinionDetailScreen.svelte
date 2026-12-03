<script>
  import OpinionContent from '../components/OpinionContent.svelte'
  import ScreenBackLink from '../components/ScreenBackLink.svelte'

  let { opinion, backHref = '#opinioni', backLabel = 'Torna alla cronologia delle opinioni' } = $props()
</script>

<main class="opinion-detail" aria-label="Opinione completa">
  <header>
    <ScreenBackLink href={backHref} label={backLabel} />
  </header>
  <article tabindex="-1" aria-label="Testo dell’opinione" data-opinion-detail-focus>
    <OpinionContent {opinion} />
  </article>
</main>

<style>
  .opinion-detail {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
    padding: var(--spacing-m);
    box-sizing: border-box;
    color: var(--app-text);
  }

  article:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }

  article {
    display: grid;
    gap: var(--spacing-xs);
    margin-block-start: var(--spacing-s);
  }
</style>
