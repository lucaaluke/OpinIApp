<script>
  import { currentMonth, days } from '../lib/profileWeek.js'
  import LiveIcon from './LiveIcon.svelte'
  import chevron from '../assets/live/chevron.svg'

  let { selectedDay = $bindable() } = $props()
</script>

<div class="week" data-node-id="44:535">
  <h2 data-node-id="44:1259">
    <a href="#calendario" aria-label={`Apri calendario, ${currentMonth.title}`}>
      {currentMonth.title}
      <LiveIcon asset={chevron} width="14px" height="8px" />
    </a>
  </h2>
  <ol data-node-id="44:1261">
    {#each days as day (day.key)}
      <li>
        <button
          type="button"
          aria-label={`${day.name} ${day.label}`}
          aria-pressed={day.key === selectedDay.key}
          aria-current={day.isToday ? 'date' : undefined}
          aria-controls="profile-intervention"
          data-opinion-link={day.opinion?.slug}
          onclick={() => (selectedDay = day)}
        >
          <time datetime={day.key} class:sunday={day.isSunday}>
            <span>{day.name[0]}</span>
            {day.date}
          </time>
        </button>
      </li>
    {/each}
  </ol>
</div>

<style>
  h2 {
    margin: 0;
    color: inherit;
    font: bold var(--font-size-3) var(--font-family-base);
  }

  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-xs);
    min-block-size: var(--touch-target-min);
    padding-inline: var(--spacing-xs);
    color: inherit;
    text-decoration: none;
  }

  /* Extend the calendar link across the card, below the day buttons. */
  a::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--spacing-xl);
  }

  h2 :global(.live-icon) {
    color: var(--neutral-700);
    rotate: 90deg;
  }

  ol {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  button {
    position: relative;
    display: block;
    inline-size: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  a:focus-visible,
  button:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--border-width);
  }

  time {
    display: grid;
    justify-items: center;
    inline-size: min(100%, 36px);
    margin-inline: auto;
    gap: var(--spacing-xxs);
    padding-block: var(--spacing-xs);
    border-radius: var(--radius-pill);
    font-size: var(--font-size-2);
  }

  time span {
    font-size: var(--font-size-3);
    line-height: calc(var(--font-size-5) * var(--line-height-base));
  }

  .sunday {
    color: var(--app-action);
  }

  button[aria-pressed='true'] time {
    background: var(--app-selection);
    color: var(--neutral-100);
  }
</style>
