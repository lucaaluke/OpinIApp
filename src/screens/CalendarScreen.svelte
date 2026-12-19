<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import LiveIcon from '../components/LiveIcon.svelte'
  import chevron from '../assets/live/chevron.svg'
  import { currentMonth, days, getMonth, weekdays } from '../lib/profileWeek.js'

  let { selectedDay = $bindable() } = $props()
  let offset = $state(0)
  let month = $derived(offset === 0 ? currentMonth : getMonth(offset))
  let selectedKey = $state(null)
  let activeDay = $derived(month.days.find(day => day.key === (selectedKey ?? selectedDay.key)))

  function selectDay(day) {
    selectedKey = day.key
    if (days.includes(day)) selectedDay = day
  }
</script>

<div class="calendar-screen">
  <LiveHeader title="Calendario" section="calendario" backHref="#me" />

  <section class="calendar" aria-labelledby="calendar-month">
    <div class="month-bar">
      <h2 id="calendar-month" aria-live="polite">{month.title}</h2>
      <button type="button" class="previous" aria-label="Mese precedente" onclick={() => offset--}>
        <LiveIcon asset={chevron} width="16px" height="9px" />
      </button>
      <button type="button" class="next" aria-label="Mese successivo" onclick={() => offset++}>
        <LiveIcon asset={chevron} width="16px" height="9px" />
      </button>
    </div>

    <div class="weekdays" aria-hidden="true">
      {#each weekdays as name}
        <span>{name[0]}</span>
      {/each}
    </div>
    <ol>
      {#each month.days as day, index (day.key)}
        {@const selected = day === activeDay}
        <li style:grid-column={index === 0 ? month.start + 1 : undefined}>
          <button
            type="button"
            class="day"
            class:sunday={day.isSunday}
            class:selected
            class:recorded={day.hasSpoken}
            aria-label={`${day.name} ${day.label}${day.hasSpoken ? ', opinione registrata' : ''}`}
            aria-current={day.isToday ? 'date' : undefined}
            aria-pressed={selected}
            aria-controls="day-preview"
            onclick={() => selectDay(day)}
          >
            <time datetime={day.key}>{day.date}</time>
          </button>
        </li>
      {/each}
    </ol>
  </section>

  <div id="day-preview" aria-live="polite" aria-atomic="true">
    {#if activeDay}
      <time datetime={activeDay.key}>{activeDay.name} {activeDay.label}</time>
      <p class:quote={activeDay.opinion}>{activeDay.opinion?.text ?? activeDay.emptyMessage}</p>
    {/if}
  </div>
</div>

<style>
  .calendar-screen {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
  }

  .calendar {
    margin-inline: var(--spacing-m);
  }

  :global([data-theme='dark']) .calendar {
    --app-action: var(--200);
  }

  .month-bar {
    display: flex;
    align-items: center;
    padding-inline-start: var(--spacing-xs);
  }

  h2 {
    margin: 0 auto 0 0;
    color: inherit;
    font: bold var(--font-size-3) var(--font-family-base);
  }

  .calendar :where(button) {
    display: grid;
    place-items: center;
    min-block-size: var(--touch-target-min);
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: var(--app-action);
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .calendar button:active {
    background: color-mix(in srgb, var(--app-action) 10%, transparent);
  }

  button:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: calc(-1 * var(--border-width));
  }

  .previous, .next {
    flex: none;
    inline-size: var(--touch-target-min);
  }

  .previous :global(.live-icon) { rotate: -90deg; }
  .next :global(.live-icon) { rotate: 90deg; }

  .weekdays, ol {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .weekdays {
    padding-block: var(--spacing-xs);
    text-align: center;
    font-size: var(--font-size-1);
    font-weight: bold;
  }

  .day {
    inline-size: 100%;
    min-block-size: clamp(var(--touch-target-min), 6dvh, 56px);
    color: inherit;
  }

  .day time {
    position: relative;
    display: grid;
    place-items: center;
    inline-size: min(100%, 36px);
    block-size: 36px;
    border-radius: var(--radius-pill);
    font-size: var(--font-size-2);
  }

  .sunday:not(.selected) time, .weekdays span:last-child {
    color: var(--app-action);
  }

  .selected time {
    background: var(--app-selection);
    color: var(--neutral-100);
  }

  .recorded time::after {
    content: '';
    position: absolute;
    inset-block-end: 2px;
    inline-size: 5px;
    block-size: 5px;
    border-radius: 50%;
    background: var(--app-action);
  }

  .recorded.selected time::after {
    background: currentColor;
  }

  #day-preview {
    margin: var(--spacing-m) var(--spacing-l) 0;
  }

  #day-preview time {
    font-weight: var(--font-weight-bold-css);
  }

  #day-preview p {
    margin: var(--spacing-xs) 0 0;
    overflow-wrap: anywhere;
    white-space: pre-line;
    line-height: 1.35;
  }

  .quote {
    font-size: var(--font-size-3);
    font-style: italic;
  }

  @media (max-height: 768px) {
    .calendar-screen :global(.live-header) { padding-block: var(--spacing-s); }
    .weekdays { padding-block: var(--spacing-xxs); }
    #day-preview { margin-block-start: var(--spacing-s); }
    .quote { font-size: var(--font-size-2); }
  }

  @media (max-height: 660px) {
    .calendar-screen :global(.live-header) { padding-block: var(--spacing-xs); }
    .day { min-block-size: 38px; }
    #day-preview { margin-block-start: var(--spacing-xs); }
  }
</style>
