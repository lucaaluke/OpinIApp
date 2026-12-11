<script>
  import LiveIcon from './LiveIcon.svelte'
  import up from '../assets/live/arrow-up.svg'
  import chevron from '../assets/live/chevron.svg'

  let {
    nodeId,
    number,
    title,
    change,
    paragraphs,
    opinionCount,
    expanded = false,
    onToggle,
  } = $props()

  const panelId = $props.id()
  const percentFormat = new Intl.NumberFormat('it-IT', { style: 'percent', signDisplay: 'exceptZero' })
  const countFormat = new Intl.NumberFormat('it-IT')
  let percentage = $derived(percentFormat.format(change / 100))
  let trend = $derived(change > 0 ? 'In aumento' : change < 0 ? 'In calo' : 'Invariato')
</script>

<li class="article-row" class:expanded data-node-id={expanded ? '33:3542' : nodeId}>
  <button
    type="button"
    class="article-trigger"
    aria-expanded={expanded}
    aria-controls={panelId}
    onclick={onToggle}
  >
    <span class="change" role="img" aria-label={`${trend}: ${percentage}`}>
      <span class="trend-icon" class:down={change < 0} aria-hidden="true">
        {#if change === 0}
          <span class="unchanged">=</span>
        {:else}
          <LiveIcon asset={up} width="18px" />
        {/if}
      </span>
      <span aria-hidden="true">{percentage}</span>
    </span>
    <span class="article-label">
      <span class="number">ART. {number}</span>
      <span class="title">{title}</span>
    </span>
    <span class="chevron">
      <LiveIcon asset={chevron} width="18px" height="10px" />
    </span>
  </button>
  <div class="article-detail" id={panelId} inert={!expanded} data-node-id="33:3634">
    <div class="article-detail-clip">
      <div class="article-detail-content">
        <div class="article-text" data-node-id="33:3636">
          {#each paragraphs as paragraph}
            <p>{paragraph}</p>
          {/each}
        </div>
        <p class="opinion-count gradient-text" data-node-id="33:3637">Opinioni attuali: {countFormat.format(opinionCount)}</p>
      </div>
    </div>
  </div>
</li>

<style>
  .article-row {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-block-size: 0;
    padding-block-end: 0;
    border: var(--border-width) solid var(--app-border);
    border-radius: var(--font-size-8);
    background-color: var(--app-card);
    --article-padding-extra: calc(var(--spacing-xxs) * 1.5);
    --article-motion: 340ms cubic-bezier(0.2, 0, 0, 1);
    transition: padding-block-end var(--article-motion);
  }

  .article-trigger {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr) max-content;
    align-items: center;
    gap: var(--spacing-s);
    box-sizing: border-box;
    inline-size: 100%;
    min-block-size: var(--touch-target-min);
    padding-block: calc(var(--spacing-s) + var(--article-padding-extra));
    padding-inline: var(--spacing-s) var(--spacing-m);
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
    transition: padding-block-end var(--article-motion);
    scroll-margin-block-end: calc(var(--spacing-xxl) + var(--spacing-xxl) + var(--spacing-l));
  }

  .article-trigger:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .change {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-xs);
    box-sizing: border-box;
    inline-size: 80px;
    min-block-size: 41px;
    border: var(--border-width) solid var(--neutral-700);
    border-radius: var(--spacing-xl);
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-bold-css);
    font-variant-numeric: tabular-nums;
  }

  .article-label {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    overflow-wrap: anywhere;
  }

  .trend-icon {
    display: grid;
    place-items: center;
    inline-size: 18px;
  }

  .trend-icon.down {
    rotate: 180deg;
  }

  .unchanged {
    font-weight: var(--font-weight-bold-css);
  }

  .number {
    font-size: var(--font-size-1);
    font-weight: var(--font-weight-bold-css);
    transition: font-size var(--article-motion);
  }

  .title {
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-light-css);
  }

  .chevron {
    display: grid;
    grid-template: 100% / 100%;
    place-items: center;
    inline-size: 10px;
    block-size: 18px;
  }

  .chevron > :global(.live-icon) {
    grid-area: 1 / 1;
    rotate: 90deg;
    transition: rotate var(--article-motion);
  }

  .expanded {
    --article-motion: 420ms cubic-bezier(0.2, 0, 0, 1);
    padding-block-end: calc(var(--spacing-m) + var(--article-padding-extra));
  }

  .expanded .article-trigger {
    grid-template-columns: minmax(0, 1fr) max-content;
    padding-block-end: var(--article-padding-extra);
  }

  .expanded .change {
    display: none;
  }

  .expanded .number {
    font-size: var(--font-size-2);
  }

  .expanded .title {
    font-weight: var(--font-weight-bold-css);
  }

  .expanded .chevron > :global(.live-icon) {
    rotate: 180deg;
  }

  .article-detail {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows var(--article-motion);
  }

  .expanded .article-detail {
    grid-template-rows: 1fr;
  }

  .article-detail-clip {
    min-block-size: 0;
    overflow: clip;
  }

  .article-detail-content {
    padding: var(--spacing-s) var(--spacing-s) 0;
    overflow-wrap: anywhere;
  }

  .article-text {
    display: grid;
    gap: var(--spacing-xs);
    max-inline-size: 270px;
    font-size: var(--font-size-3);
    font-weight: var(--font-weight-light-css);
    white-space: pre-line;
  }

  p {
    margin: 0;
  }

  .opinion-count {
    margin-block-start: var(--spacing-m);
    margin-inline-end: var(--spacing-xs);
    font-size: var(--font-size-1);
    font-weight: var(--font-weight-medium-css);
    --text-gradient: linear-gradient(
      90.63021875319615deg,
      var(--app-gradient-start) 1.1592%,
      var(--color3) 27.883%,
      var(--color4) 41.245%,
      var(--color5) 54.607%
    );
  }

  .article-row:not(.expanded) .opinion-count {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .article-row,
    .expanded {
      --article-motion: 0ms;
    }
  }

  @container live-panel (max-width: 17rem) {
    .article-trigger {
      gap: var(--spacing-xs);
      padding-inline: var(--spacing-xs) var(--spacing-s);
    }

    .change {
      inline-size: auto;
      padding-inline: var(--spacing-xs);
    }
  }
</style>
