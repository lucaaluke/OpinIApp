<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import ProfileWeek from '../components/ProfileWeek.svelte'
  import ProfileStat from '../components/ProfileStat.svelte'
  import OpinionDetailScreen from './OpinionDetailScreen.svelte'
  import filamenti from '../assets/me/filamenti.png'
  import history from '../assets/me/history.svg'
  import { days, today } from '../lib/profileWeek.js'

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
      <LiveHeader title="Bentornato, Marco" section="me" />

      <div class="opinions-container" data-node-id="44:255">
        <a class="opinions bubble" href="#opinioni" data-node-id="41:253">
          <img class="opinions-art" src={filamenti} alt="" width="2000" height="1420" data-node-id="41:247" />
          <div class="opinions-summary" data-node-id="44:256">
            <h2>Opinioni rilasciate:</h2>
            <p class="gradient-text">3228</p>
          </div>
        </a>
      </div>

      <ProfileWeek {days} {today} bind:selectedDate />

      <div class="intervention-container" data-node-id="44:343">
        <svelte:element
          this={selectedOpinion ? 'a' : 'section'}
          id="profile-intervention"
          class="intervention bubble"
          href={selectedOpinion ? '#me/' + selectedOpinion.slug : undefined}
          data-opinion-link={selectedOpinion?.slug}
          data-node-id="44:342"
          aria-labelledby="intervention-heading"
        >
          <div class="intervention-copy" aria-live="polite" aria-atomic="true">
            <h2 id="intervention-heading" data-node-id="44:341">
              {#if selectedDay.interventionTitle}
                {selectedDay.interventionTitle}
              {:else if selectedDay.upcoming}
                {selectedDay.name}
              {:else}
                Intervento di {selectedDate === today ? 'oggi' : selectedDay.name.toLowerCase()}:
              {/if}
            </h2>
            <p data-node-id="44:344">{selectedOpinion ? `“${selectedOpinion.text}”` : selectedDay.emptyMessage ?? 'Ancora nessuna opinione'}</p>
          </div>
        </svelte:element>
      </div>

      <ul class="stats" class:paired={Boolean(selectedOpinion)} data-node-id="44:368" aria-label="Statistiche personali">
        <ProfileStat value="35.57" label="minuti registrati" nodeId="44:358" />
        {#if selectedOpinion}
          <ProfileStat value="2gg" label="Al provvedimento" nodeId="44:365" />
        {/if}
        <ProfileStat icon={history} label="Cronologia provvedimenti" nodeId="44:362" href="#cronologia" />
      </ul>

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
    padding: 0 var(--spacing-m) var(--spacing-m);
  }

  .opinions,
  .intervention {
    box-sizing: border-box;
    padding-block: var(--spacing-xl);
  }

  .opinions {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 174fr) minmax(0, 123fr);
    gap: var(--spacing-xs);
    align-items: center;
    min-block-size: 163px;
    padding-inline: var(--spacing-m);
    overflow: clip;
    color: inherit;
    text-decoration: none;
  }

  .opinions:focus-visible,
  .intervention:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }

  .opinions-art {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    object-position: center 40%;
    opacity: 0.8;
    transform: scaleX(-1);
  }

  :global([data-theme='dark']) .opinions-art {
    opacity: 0.18;
  }

  @media (max-width: 22rem) {
    .opinions-art {
      object-position: center 10%;
    }
  }

  .opinions-summary {
    position: relative;
    display: grid;
    gap: var(--spacing-s);
    grid-column: 2;
    text-align: center;
  }

  .me-layout :global(h2) {
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-medium-css);
  }

  h2,
  p {
    margin: 0;
  }

  .opinions-summary p {
    --text-gradient: var(--text-gradient-large);
    margin-inline: auto;
    font-size: var(--font-size-7);
    font-weight: var(--font-weight-medium-css);
  }

  .intervention-container {
    padding: var(--spacing-s) var(--spacing-m);
  }

  .intervention {
    display: block;
    min-block-size: 113px;
    padding-inline: var(--spacing-l);
    color: inherit;
    text-decoration: none;
  }

  .intervention-copy {
    display: grid;
    gap: var(--spacing-xs);
  }

  .intervention p {
    font-size: var(--font-size-4);
    font-style: italic;
    font-weight: var(--font-weight-light-css);
  }

  .stats {
    display: grid;
    grid-auto-rows: 1fr;
    gap: var(--spacing-s) var(--spacing-xs);
    margin: 0;
    padding: 0 var(--spacing-m);
    list-style: none;
  }

  .stats.paired {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

</style>
