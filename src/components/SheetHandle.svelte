<script>
  let {
    element = $bindable(),
    dragging = $bindable(false),
    expanded,
    controls,
    label,
    setDragOffset,
    onChange,
    children,
  } = $props()

  let dragStart
  let dragOffset = 0
  let suppressClick = false

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    suppressClick = false
    dragStart = { id: event.pointerId, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event) {
    if (dragStart?.id !== event.pointerId) return
    dragOffset = event.clientY - dragStart.y
    dragging ||= Math.abs(dragOffset) > 6
    if (dragging) setDragOffset(dragOffset)
  }

  function finishDrag(event) {
    if (dragStart?.id !== event.pointerId) return
    suppressClick = dragging
    if (event.type === 'pointerup' && Math.abs(dragOffset) >= 24) onChange(dragOffset < 0)
    dragStart = null
    dragging = false
    dragOffset = 0
    setDragOffset(0)
  }

  function togglePanel(event) {
    if (event.detail === 0 || !suppressClick) onChange(!expanded)
    suppressClick = false
  }
</script>

<button
  class="panel-toggle"
  type="button"
  bind:this={element}
  aria-expanded={controls ? expanded : undefined}
  aria-label={label}
  aria-controls={controls}
  onclick={togglePanel}
  onpointerdown={startDrag}
  onpointermove={moveDrag}
  onpointerup={finishDrag}
  onpointercancel={finishDrag}
  onlostpointercapture={finishDrag}
>{@render children()}</button>

<style>
  .panel-toggle {
    display: grid;
    justify-items: center;
    align-content: center;
    gap: var(--spacing-xs);
    inline-size: 100%;
    min-block-size: var(--sheet-handle-size);
    padding: var(--spacing-s) var(--spacing-m) var(--spacing-xs);
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
    touch-action: none;
    user-select: none;
    cursor: grab;
  }

  .panel-toggle::before {
    content: '';
    inline-size: var(--spacing-xl);
    block-size: var(--spacing-xxs);
    border-radius: var(--radius-pill);
    background: var(--app-secondary);
  }

  .panel-toggle:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--spacing-xxs));
  }
</style>
