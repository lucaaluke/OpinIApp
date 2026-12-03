<script>
  import LiveIcon from './LiveIcon.svelte'
  import search from '../assets/map/search.svg'
  import close from '../assets/icons/search-clear.svg'

  let { value = $bindable(''), placeholder, label, submitLabel = label, pending = false, onSubmit, nodeIds } = $props()
  let input

  function submit(event) {
    event.preventDefault()
    onSubmit?.()
  }

  function clearSearch() {
    value = ''
    input?.focus()
  }
</script>

<div class="search-container" data-node-id={nodeIds.container}>
  <form class="search-field" class:has-value={value.length > 0} role="search" onsubmit={submit} data-node-id={nodeIds.field}>
    <input type="search" enterkeyhint="search" aria-label={label} {placeholder} bind:this={input} bind:value data-node-id={nodeIds.input} />
    {#if value.length > 0}
      <button type="button" class="search-action clear-icon" aria-label="Cancella ricerca" onclick={clearSearch}>
        <span class="clear-glyph">
          <LiveIcon asset={close} width="17.1072px" height="17.1071px" />
        </span>
      </button>
    {/if}
    <button type="submit" class="search-action search-icon" aria-label={submitLabel} disabled={pending || !value.trim()}>
      <LiveIcon asset={search} width="var(--search-glyph-size)" />
    </button>
  </form>
</div>

<style>
  .search-container {
    padding-block-end: var(--spacing-s);
  }

  .search-field {
    --search-glyph-size: 16.113px;
    position: relative;
    display: flex;
    align-items: center;
    block-size: 38px;
    border-radius: var(--radius-pill);
    background-color: var(--app-panel);
    box-shadow: var(--shadow-live-panel);
  }

  .search-field:focus-within {
    outline: var(--border-width) solid var(--app-action);
  }

  input {
    box-sizing: border-box;
    inline-size: 100%;
    min-inline-size: 0;
    min-block-size: var(--touch-target-min);
    padding-inline: var(--spacing-m) var(--spacing-xxl);
    border: 0;
    border-radius: inherit;
    outline: none;
    background: transparent;
    color: inherit;
    appearance: none;
    font: inherit;
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-light-css);
  }

  input::placeholder {
    color: var(--app-secondary);
  }

  input::-webkit-search-cancel-button {
    display: none;
  }

  .has-value input {
    padding-inline-end: calc(2 * var(--touch-target-min) + var(--spacing-s));
  }

  .search-action {
    position: absolute;
    display: grid;
    place-items: center;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: var(--app-action);
    cursor: pointer;
  }

  .search-icon {
    inset-inline-end: var(--spacing-xs);
  }

  .clear-icon {
    inset-inline-end: calc(var(--spacing-xs) + var(--touch-target-min));
  }

  .clear-glyph {
    justify-self: end;
    margin-inline-end: calc(var(--spacing-s) - (var(--touch-target-min) - var(--search-glyph-size)) / 2);
  }

  .search-action:disabled {
    color: var(--app-disabled);
    cursor: default;
  }

  .search-action:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }
</style>
