<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import ProfileWeek from '../components/ProfileWeek.svelte'
  import ProfileStat from '../components/ProfileStat.svelte'
  import OpinionDetailScreen from './OpinionDetailScreen.svelte'
  import filamenti from '../assets/me/filamenti.png'
  import { activity, days, today } from '../lib/profileWeek.js'

  let { opinion = null } = $props()

  let selectedDate = $state(today)
  let selectedDay = $derived(days.find(day => day.date === selectedDate))
  let selectedOpinion = $derived(selectedDay.opinion)

  $effect(() => {
    if (opinion) selectedDate = opinion.dayOfMonth
  })
</script>

{#if opinion}
  <OpinionDetailScreen {opinion} backHref="#me" backLabel="Torna all’Area personale" />
{:else}
  <div class="me-screen" data-node-id="41:95">
    <div class="me-layout">
      <div class="opinions-container" data-node-id="44:255">
        <div class="opinions bubble" data-node-id="41:253">
          <img class="opinions-art" src={filamenti} alt="" width="2000" height="1420" data-node-id="41:247" />
          <LiveHeader title="Bentornato, Marco" section="me" />
          <a class="opinions-summary" href="#opinioni" data-node-id="44:256">
            <p>3228</p>
            <h2>Opinioni rilasciate</h2>
          </a>
        </div>
      </div>

      <ProfileWeek {days} {today} bind:selectedDate />

      <section
        class="intervention-container"
        id="profile-intervention"
        aria-label={`Intervento di ${selectedDate === today ? 'oggi' : selectedDay.name.toLowerCase()}`}
        aria-live="polite"
        aria-atomic="true"
        data-node-id="44:343"
      >
        <svelte:element
          this={selectedOpinion ? 'a' : 'div'}
          class="intervention bubble"
          href={selectedOpinion ? '#me/' + selectedOpinion.slug : undefined}
          data-opinion-link={selectedOpinion?.slug}
          data-node-id="44:342"
        >
          <p data-node-id="44:344">{selectedOpinion ? `“${selectedOpinion.text}”` : selectedDay.emptyMessage ?? 'Ancora nessuna opinione'}</p>
        </svelte:element>
      </section>

      <section class="statistics" aria-labelledby="profile-statistics">
        <h2 class="profile-heading" id="profile-statistics">Statistiche</h2>
        <ul class="stats" class:single={!selectedOpinion} data-node-id="44:368" aria-label="Statistiche personali">
          <ProfileStat value="35.57" label="Minuti registrati" nodeId="44:358" />
          {#if selectedOpinion}
            <ProfileStat value="2gg" label="Al provvedimento" nodeId="44:365" />
          {/if}
        </ul>

        <ul class="stats activity" aria-label="Giorni in cui hai espresso un’opinione">
          <ProfileStat value="{activity.streak}gg" label="Serie in corso" />
          <ProfileStat value="{activity.longestStreak}gg" label="Serie più lunga" />
          <ProfileStat value={activity.monthlyCount} label="Giorni attivi nel mese" />
          <ProfileStat value="{activity.weeklyCount}/{activity.weeklyGoal}" label="Obiettivo settimanale" />
        </ul>
      </section>
    </div>
  </div>
{/if}

<style>
  .me-screen {
    color: var(--app-text);
  }

  .me-layout {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
  }

  .opinions-container {
    padding: var(--spacing-m);
  }

  .opinions {
    position: relative;
    isolation: isolate;
    container-type: inline-size;
    display: grid;
    grid-template-rows: auto 1fr;
    min-block-size: 208px;
    overflow: clip;
  }

  .opinions :global(.live-header) {
    padding-block-end: var(--spacing-s);
  }

  .opinions :global(h1) {
    font-size: clamp(var(--font-size-4), 7.3cqi, var(--font-size-5));
  }

  .opinions:has(.opinions-summary:focus-visible),
  .intervention:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }

  .opinions-art {
    position: absolute;
    z-index: -1;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: center top;
    opacity: 0.8;
  }

  :global([data-theme='dark']) .opinions-art {
    opacity: 0.18;
  }

  .opinions-summary {
    display: grid;
    align-content: start;
    gap: calc(var(--spacing-xs) + var(--spacing-xxs));
    padding: 0 var(--spacing-m) var(--spacing-m);
    color: inherit;
    text-align: start;
    text-decoration: none;
    outline: none;
  }

  .opinions-summary h2 {
    font-size: var(--font-size-4);
    white-space: nowrap;
  }

  h2,
  p {
    margin: 0;
  }

  .me-layout :global(.profile-heading) {
    margin: 0 var(--spacing-m);
    padding-inline-start: var(--spacing-xs);
    color: inherit;
    font-size: var(--font-size-3);
    font-family: var(--font-family-base);
    font-weight: var(--font-weight-bold-css);
  }

  .opinions-summary h2,
  .opinions-summary p {
    font-family: var(--font-family-base);
    font-weight: var(--font-weight-roman-css);
  }

  .opinions-summary p {
    color: var(--app-accent);
    font-size: var(--font-size-10);
    line-height: 1;
  }

  .intervention-container {
    padding: var(--spacing-s) var(--spacing-m);
  }

  .intervention {
    display: block;
    padding: var(--spacing-m) var(--spacing-l);
    color: inherit;
    text-decoration: none;
  }

  .intervention p {
    font-size: var(--font-size-4);
    font-style: italic;
  }

  .statistics {
    display: grid;
    grid-template-columns: minmax(0, 1fr) fit-content(44%);
    column-gap: var(--spacing-m);
    padding-block-start: var(--spacing-m);
  }

  .statistics h2,
  .stats {
    grid-column: 1 / -1;
  }

  .stats {
    display: grid;
    grid-template-columns: subgrid;
    row-gap: var(--spacing-xs);
    margin: 0;
    padding: 0 var(--spacing-m) 0 var(--spacing-l);
    list-style: none;
  }

  .stats.single {
    grid-template-columns: 1fr;
  }

  .activity {
    margin-block-start: var(--spacing-xs);
  }
</style>
