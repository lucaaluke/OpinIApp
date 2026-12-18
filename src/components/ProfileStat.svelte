<script>
  let { label, value, nodeId } = $props()
</script>

<li class="profile-stat" data-node-id={nodeId}>
  <span class="stat-value">{value}</span>
  <span>{label}</span>
</li>

<style>
  .profile-stat {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-xxs);
    padding-block: var(--spacing-s);
    font-size: var(--font-size-1);
    text-align: start;
  }

  .stat-value {
    font-size: var(--font-size-8);
    white-space: nowrap;
  }
</style>
