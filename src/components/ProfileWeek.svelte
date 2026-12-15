<script>
  let { days, today, selectedDate = $bindable() } = $props()
</script>

<section class="week" data-node-id="44:535" aria-labelledby="profile-month">
  <h2 id="profile-month" data-node-id="44:1259">Novembre 2026</h2>
  <ol data-node-id="44:1261">
    {#each days as day (day.date)}
      <li>
        <button
          type="button"
          class:sunday={day.isSunday}
          class:selected={day.date === selectedDate}
          class:today={day.date === today}
          aria-label={`${day.name} ${day.date} novembre 2026`}
          aria-current={day.date === today ? 'date' : undefined}
          aria-pressed={day.date === selectedDate}
          aria-controls="profile-intervention"
          onclick={() => selectedDate = day.date}
        >
          <time datetime={'2026-11-' + day.date}>
            <span class="weekday">{day.letter}</span>
            <span>{day.date}</span>
          </time>
        </button>
      </li>
    {/each}
  </ol>
</section>

<style>
  .week {
    box-sizing: border-box;
    min-block-size: 108px;
    padding-block-start: var(--spacing-m);
    color: var(--app-text);
  }

  h2 {
    margin: 0 var(--spacing-m);
    padding-inline-start: var(--spacing-xs);
    color: inherit;
    font-family: var(--font-family-base);
    font-weight: var(--font-weight-roman-css);
  }

  ol {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0;
    margin-inline: clamp(0px, (100% - 7 * var(--touch-target-min)) / 2, var(--spacing-m));
    padding: 0;
    list-style: none;
  }

  li {
    inline-size: min(var(--touch-target-min), calc(100% / 7));
  }

  button {
    display: grid;
    place-items: center;
    inline-size: 100%;
    min-block-size: var(--touch-target-min);
    padding: 0;
    border: 0;
    border-radius: var(--spacing-xl);
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  button:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--border-width));
  }

  time {
    display: flex;
    flex-direction: column;
    align-items: center;
    inline-size: min(100%, calc(var(--spacing-l) + var(--spacing-xxs)));
    gap: var(--spacing-xxs);
    padding-block: var(--spacing-xs);
    border-radius: var(--spacing-xl);
    font-size: var(--font-size-2);
  }

  .weekday {
    font-size: var(--font-size-3);
    line-height: calc(var(--font-size-5) * var(--line-height-base));
  }

  .sunday:not(.selected) time {
    color: var(--app-accent);
  }

  .selected time {
    background-color: var(--app-selection);
    color: var(--neutral-100);
  }

  .today:not(.selected) time {
    outline: var(--border-width) solid var(--app-secondary);
    outline-offset: calc(-1 * var(--border-width));
  }

</style>
