<script>
  import LiveIcon from './LiveIcon.svelte'
  import close from '../assets/icons/search-clear.svg'

  let {
    value = $bindable(''),
    editing = $bindable(false),
    placeholder,
    label,
    pending = false,
    onSubmit,
    onClose,
    nodeIds = {},
  } = $props()
  let input

  function focus() {
    input?.focus({ preventScroll: true })
  }

  function submit(event) {
    event.preventDefault()
    if (pending || !value.trim()) return
    input.blur()
    onSubmit?.()
  }

  function closeSearch() {
    value = ''
    editing = false
    input.blur()
    onClose?.()
  }

  function leaveSearch(event) {
    if (!value && !event.currentTarget.contains(event.relatedTarget)) editing = false
  }

  function handleKey(event) {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    closeSearch()
  }
</script>

<div class="search-container" data-node-id={nodeIds.container}>
  <form class="search-field bubble" role="search" aria-busy={pending} onsubmit={submit} onfocusout={leaveSearch} data-node-id={nodeIds.field}>
    <input
      type="search"
      enterkeyhint="search"
      aria-label={label}
      {placeholder}
      bind:this={input}
      bind:value
      onfocus={() => (editing = true)}
      onkeydown={handleKey}
      data-node-id={nodeIds.input}
    />
    {#if editing || value.length > 0}
      <button type="button" class="search-action close-icon" aria-label="Chiudi ricerca" onclick={closeSearch}>
        <LiveIcon asset={close} width="17.1072px" height="17.1071px" />
      </button>
    {:else}
      <button type="button" class="search-action" aria-label={label} onclick={focus}>
        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="7" cy="7" r="5.75" />
          <path d="M11.25 11.25 15.75 15.75" stroke-linecap="round" />
        </svg>
      </button>
    {/if}
  </form>
</div>

<style>
  .search-container {
    padding-block-end: var(--search-spacing, var(--spacing-s));
  }

  .search-field {
    /* Keep the 44px touch targets centered within the 38px pill. */
    position: relative;
    display: flex;
    block-size: 38px;
    align-items: center;
    margin: 0;
    padding: 0;
    border-radius: var(--radius-pill);
    --search-hint: color-mix(in srgb, var(--app-text) 46%, var(--neutral-700));
    color: var(--search-hint);
  }

  .search-field:focus-within {
    outline: var(--border-width) solid var(--app-action);
  }

  input {
    box-sizing: border-box;
    inline-size: 100%;
    min-inline-size: 0;
    block-size: var(--touch-target-min);
    padding-inline: var(--spacing-m) calc(var(--touch-target-min) + var(--spacing-xs));
    border: 0;
    border-radius: inherit;
    outline: none;
    background: transparent;
    color: var(--app-text);
    appearance: none;
    font: inherit;
    font-size: var(--font-size-2);
  }

  input::placeholder {
    color: var(--search-hint);
    opacity: 1;
  }

  input::-webkit-search-cancel-button {
    display: none;
  }

  .search-action {
    position: absolute;
    inset-inline-end: var(--spacing-xs);
    inset-block-start: 50%;
    translate: 0 -50%;
    z-index: 1;
    display: grid;
    place-items: center;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  .search-action svg {
    display: block;
    inline-size: 17px;
    block-size: 17px;
  }

  .search-action:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }
</style>
