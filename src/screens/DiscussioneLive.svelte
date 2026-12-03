<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import DiscussionArticle from '../components/DiscussionArticle.svelte'
  import LiveIcon from '../components/LiveIcon.svelte'
  import LiveTabBar from '../components/LiveTabBar.svelte'
  import graph from '../assets/live/discussione-live.png'
  import search from '../assets/live/search.svg'

  const articleFour = {
    number: 'ART. 4',
    title: 'Il diritto al lavoro',
    change: '+3%',
    paragraphs: [
      'La Repubblica riconosce a tutti i cittadini il diritto al lavoro e promuove\nle condizioni che rendano\neffettivo questo diritto.',
      "Ogni cittadino ha il dovere di svolgere, secondo le proprie possibilità e la propria scelta, un'attività o una funzione\nche concorra al progresso materiale\no spirituale della società.",
    ],
    opinionCount: 45633,
  }

  const articles = [
    { id: '33:2973', emphasized: true },
    { id: '33:3299' },
    { id: '33:3343' },
    { id: '33:3365' },
  ].map(article => ({ ...articleFour, ...article }))

  let openArticleId = $state(null)
</script>

<div class="live-screen" data-node-id="12:1620">
  <div class="live-layout">
    <LiveHeader />

    <figure class="live-chart" data-node-id="30:2271">
      <img
        src={graph}
        width="322"
        height="319"
        alt="Grafico circolare della discussione sugli articoli della Costituzione"
        data-node-id="30:2272"
      />
    </figure>

    <div class="articles-container" data-node-id="33:2963">
      <section class="articles-panel" data-node-id="33:2964" aria-labelledby="discussion-articles">
        <div class="articles-heading" data-node-id="33:2966">
          <h2 id="discussion-articles" data-node-id="33:2967">Articoli più discussi</h2>
          <LiveIcon asset={search} width="16.113px" />
        </div>
        <ul class="articles-list">
          {#each articles as { id, ...article } (id)}
            <DiscussionArticle
              nodeId={id}
              {...article}
              expanded={openArticleId === id}
              onToggle={() => (openArticleId = openArticleId === id ? null : id)}
            />
          {/each}
        </ul>
      </section>
    </div>

    <LiveTabBar />
  </div>
</div>

<style>
  .live-screen {
    min-block-size: 100dvh;
    background-color: var(--neutral-400);
    color: var(--neutral-b);
  }

  .live-layout {
    max-inline-size: 402px;
    margin-inline: auto;
  }

  .live-chart {
    display: grid;
    place-items: center;
    margin: 0;
    padding: calc(var(--spacing-xxs) / 2) var(--spacing-m);
  }

  .live-chart img {
    display: block;
    max-inline-size: 100%;
    block-size: auto;
    filter: drop-shadow(var(--shadow-live-chart));
  }

  .articles-container {
    padding: var(--spacing-m);
  }

  .articles-panel {
    container: live-panel / inline-size;
    padding: var(--spacing-m);
    border-radius: var(--spacing-xl);
    background-color: var(--neutral-300);
    box-shadow: var(--shadow-live-panel);
  }

  .articles-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-xs);
  }

  h2 {
    margin: 0;
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-bold-css);
  }

  .articles-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    margin: var(--spacing-xs) 0 0;
    padding: 0;
    list-style: none;
  }
</style>
