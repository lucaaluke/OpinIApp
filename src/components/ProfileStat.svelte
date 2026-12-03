<script>
  import LiveIcon from './LiveIcon.svelte'

  let { label, value, icon, nodeId, href } = $props()
</script>

<li class="profile-stat" class:history={Boolean(icon)} data-node-id={nodeId}>
  <svelte:element this={href ? 'a' : 'div'} {href} class="stat-content">
    {#if icon}
      <LiveIcon asset={icon} width="32.4914px" height="31.2543px" />
    {:else}
      <span class="stat-value">{value}</span>
    {/if}
    <span>{label}</span>
  </svelte:element>
</li>

<style>
  .profile-stat {
    display: grid;
    box-sizing: border-box;
    min-block-size: 104.5px;
    min-inline-size: 0;
    max-inline-size: 168px;
    border-radius: var(--spacing-xl);
    background: var(--app-panel);
    box-shadow: var(--shadow-live-panel);
    font-size: var(--font-size-1);
    font-weight: var(--font-weight-medium-css);
    text-align: center;
  }

  .stat-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: var(--spacing-xxs);
    min-inline-size: 0;
    padding: var(--spacing-s) clamp(var(--spacing-xs), 4vw, var(--spacing-l));
    border-radius: inherit;
    color: inherit;
    text-decoration: none;
  }

  .stat-content:focus-visible {
    outline: var(--border-width) solid currentColor;
    outline-offset: calc(-1 * var(--spacing-xxs));
  }

  .profile-stat:nth-child(even) {
    inline-size: 100%;
    max-inline-size: 169px;
    justify-self: end;
  }

  .stat-value {
    font-size: var(--font-size-8);
  }

  .history {
    background: var(--app-selection);
    color: var(--neutral-100);
  }
</style>
