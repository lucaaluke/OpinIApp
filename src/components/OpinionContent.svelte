<script>
  let { opinion, preview = false } = $props()
</script>

<p class="opinion-text" class:preview data-node-id={preview ? opinion.textId : undefined}>{opinion.text}</p>
<p class="opinion-date" data-node-id={preview ? opinion.dateId : undefined}>{opinion.date}</p>

<style>
  p {
    margin: 0;
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-light-css);
  }

  .opinion-text {
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .preview {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .opinion-date {
    color: var(--app-secondary);
  }

  @media (prefers-contrast: more), (forced-colors: active) {
    .opinion-date {
      color: inherit;
    }
  }
</style>
