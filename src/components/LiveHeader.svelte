<script>
  import LiveIcon from './LiveIcon.svelte'
  import settings from '../assets/icons/settings.svg'
  import back from '../assets/icons/opinions-back.svg'

  let { title = 'Discussione Live', section = 'aggiornamenti', backHref, backLabel = 'Torna a Me' } = $props()

  const nodeIds = {
    aggiornamenti: { header: '12:1659', title: '12:1658', icons: '44:667' },
    me: { header: '41:201', title: '41:202', icons: '44:675' },
    mappa: { header: '44:643', title: '44:644', icons: '44:683' },
    opinioni: { header: '44:1081', title: '44:1082', icons: '44:1083', titleGroup: '61:180', back: '61:178' },
    cronologia: { header: '44:1182', title: '44:1183', icons: '44:1184', titleGroup: '61:177', back: '61:175' },
  }
  let ids = $derived(nodeIds[section] ?? {})
</script>

<header class="live-header" data-node-id={ids.header}>
  {#snippet heading()}
    <h1 tabindex="-1" data-node-id={ids.title}>{title}</h1>
  {/snippet}
  {#if backHref}
    <div class="header-title" data-node-id={ids.titleGroup}>
      <a class="back-link" href={backHref} aria-label={backLabel} data-node-id={ids.back}>
        <LiveIcon asset={back} width="18px" height="var(--back-icon-height)" />
      </a>
      {@render heading()}
    </div>
  {:else}
    {@render heading()}
  {/if}
  {#if section !== 'calendario'}
    <a class="settings-link" href="#impostazioni" aria-label="Impostazioni" data-node-id={ids.icons}>
      <LiveIcon asset={settings} width="var(--header-icon-width)" height="17.5px" />
    </a>
  {/if}
</header>

<style>
  .live-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-s);
    padding: var(--font-size-5) var(--spacing-m);
    color: var(--app-accent);
  }

  h1 {
    margin: 0;
    font-size: var(--font-size-5);
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: var(--spacing-s);
    min-inline-size: 0;
    min-block-size: calc(var(--font-size-5) * var(--line-height-base));
  }

  .header-title h1 {
    text-box: trim-both cap alphabetic;
  }

  .back-link {
    --back-icon-height: 10px;
    display: grid;
    place-items: center;
    flex: none;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    margin-inline: calc((var(--back-icon-height) - var(--touch-target-min)) / 2);
    margin-block: calc((var(--font-size-5) * var(--line-height-base) - var(--touch-target-min)) / 2);
    border-radius: var(--radius-pill);
    color: inherit;
  }

  .back-link > :global(.live-icon) {
    rotate: -90deg;
  }

  .back-link:focus-visible,
  .settings-link:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .settings-link {
    --header-icon-width: 17.4971px;
    display: grid;
    place-items: center;
    flex: none;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    margin: calc((var(--icon-size-s) - var(--touch-target-min)) / 2)
      calc((var(--header-icon-width) - var(--touch-target-min)) / 2);
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

</style>
