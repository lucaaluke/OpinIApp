<script module>
  // Testo vigente del Senato: https://www.senato.it/istituzione/la-costituzione
  import constitutionArticles from '../lib/constitutionArticles.json'

  const rowNodes = ['33:2973', '33:3299', '33:3343', '33:3365']
  const firstTrends = [randomInteger(1, 9), randomInteger(-9, -1), 0]

  const articles = constitutionArticles
    .map(article => ({ ...article, opinionCount: randomInteger(12000, 51000) }))
    .sort((a, b) => b.opinionCount - a.opinionCount)
    .map((article, index) => ({
      ...article,
      nodeId: rowNodes[index],
      change: firstTrends[index] ?? randomInteger(-9, 9),
    }))

  function randomInteger(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1))
  }
</script>

<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import DiscussionChart from '../components/DiscussionChart.svelte'
  import DiscussionArticle from '../components/DiscussionArticle.svelte'
  import LiveIcon from '../components/LiveIcon.svelte'
  import search from '../assets/live/search.svg'
  let openArticleId = $state(null)
</script>

<div class="live-screen" data-node-id="12:1620">
  <div class="live-layout">
    <LiveHeader />

    <DiscussionChart />

    <section class="articles-container" data-node-id="33:2963" aria-labelledby="discussion-articles">
      <div class="articles-heading" data-node-id="33:2966">
        <h2 id="discussion-articles" data-node-id="33:2967">Articoli più discussi</h2>
        <LiveIcon asset={search} width="16.113px" />
      </div>
      <ul class="articles-list">
        {#each articles as article (article.number)}
          <DiscussionArticle
            {...article}
            expanded={openArticleId === article.number}
            onToggle={() => (openArticleId = openArticleId === article.number ? null : article.number)}
          />
        {/each}
      </ul>
    </section>
  </div>
</div>

<style>
  .live-screen {
    color: var(--app-text);
  }

  .live-layout {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
  }

  .articles-container {
    container: live-panel / inline-size;
    padding-block: var(--spacing-xl) var(--spacing-m);
    padding-inline: var(--spacing-m);
  }

  .articles-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-xs);
    padding-block-end: var(--spacing-s);
  }

  h2 {
    margin: 0;
    color: inherit;
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-bold-css);
  }

  .articles-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }
</style>
