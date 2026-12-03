<script>
  let { asset, width, height = width } = $props()
</script>

<span
  class="live-icon"
  aria-hidden="true"
  style:--icon-asset={`url("${asset}")`}
  style:inline-size={width}
  style:block-size={height}
></span>

<style>
  .live-icon {
    display: block;
    flex: none;
    background-color: currentColor;
    mask: var(--icon-asset) center / contain no-repeat;
  }
</style>
