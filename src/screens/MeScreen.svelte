<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import ProfileWeek from '../components/ProfileWeek.svelte'
  import ProfileStat from '../components/ProfileStat.svelte'
  import OpinionDetailScreen from './OpinionDetailScreen.svelte'
  import opinionsImage from '../assets/me/opinions.png'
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
        <a class="opinions" href="#opinioni" data-node-id="41:253">
          <div class="opinions-art" data-node-id="41:247">
            <img src={opinionsImage} alt="" width="1157" height="1359" />
          </div>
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
          class="intervention"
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

      <ul class="stats" data-node-id="44:368" aria-label="Statistiche personali">
        <ProfileStat value="35.57" label="minuti registrati" nodeId="44:358" />
        <ProfileStat value="1,4%" label="Influenza" nodeId="44:359" />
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
    --text-gradient: linear-gradient(
      90deg,
      var(--app-gradient-start) 1.0979%,
      var(--color3) 42.429%,
      var(--color4) 63.095%,
      var(--color5) 83.761%
    );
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
    border-radius: var(--spacing-xl);
    background: var(--app-panel);
    box-shadow: var(--shadow-live-panel);
  }

  .opinions {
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
    position: relative;
    block-size: 163px;
    overflow: clip;
  }

  .opinions-art img {
    position: absolute;
    inset-block-start: -0.1%;
    inset-inline-start: 0.06%;
    inline-size: 100.3%;
    block-size: auto;
  }

  .opinions-summary {
    text-align: center;
  }

  h2,
  p {
    margin: 0;
    font-weight: var(--font-weight-medium-css);
  }

  h2 {
    font-size: var(--font-size-2);
  }

  .opinions-summary p {
    margin-inline: auto;
    font-size: var(--font-size-7);
  }

  .intervention-container {
    padding: var(--spacing-s) var(--spacing-m);
  }

  .intervention {
    box-sizing: border-box;
    display: block;
    min-block-size: 113px;
    padding: var(--spacing-m) var(--spacing-l);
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
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-s) var(--spacing-xs);
    margin: 0;
    padding: 0 var(--spacing-m);
    list-style: none;
  }

  @media (max-width: 22rem) {
    .opinions-art img {
      inset-block-start: auto;
      inset-block-end: 0;
    }
  }

</style>
