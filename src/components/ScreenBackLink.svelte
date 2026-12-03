<script>
  import LiveIcon from './LiveIcon.svelte'
  import back from '../assets/icons/opinions-back.svg'

  let { href, label } = $props()
</script>

<a class="back-link" {href} aria-label={label}>
  <LiveIcon asset={back} width="18px" height="var(--back-icon-height)" />
</a>

<style>
  .back-link {
    --back-icon-height: 10px;
    display: grid;
    place-items: center;
    inline-size: var(--touch-target-min);
    block-size: var(--touch-target-min);
    margin-inline-start: calc((var(--back-icon-height) - var(--touch-target-min)) / 2);
    border-radius: var(--radius-pill);
    color: var(--app-accent);
  }

  .back-link > :global(.live-icon) {
    rotate: -90deg;
  }

  .back-link:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }
</style>
