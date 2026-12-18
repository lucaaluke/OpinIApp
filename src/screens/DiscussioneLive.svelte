<script module>
  const rowNodes = ['33:2973', '33:3299', '33:3343', '33:3365']

  function normalizeText(text) {
    return text.trim().toLocaleLowerCase('it-IT').normalize('NFD').replace(/\p{M}/gu, '')
  }
</script>

<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import DiscussionChart from '../components/DiscussionChart.svelte'
  import { groups } from '../lib/discussion.js'
  import DiscussionArticle from '../components/DiscussionArticle.svelte'
  import SearchField from '../components/SearchField.svelte'

  let category = $state.raw(groups[0])
  let openArticleId = $state(null)
  let searchOpen = $state(false)
  let query = $state('')
  let results = $state()

  let term = $derived(normalizeText(query))
  let articleNumber = $derived(term.match(/^(?:art(?:icolo|\.)?\s*)?(\d+)$/)?.[1])
  let visibleArticles = $derived(category.ranking.filter(({ number, title, paragraphs }) => {
    if (!term) return true
    if (articleNumber) return number === Number(articleNumber)
    return normalizeText([title, ...paragraphs].join(' ')).includes(term)
  }))

  function focusResults() {
    const firstResult = results.querySelector('button') ?? results
    firstResult.focus()
  }

  function onCategoryChange(group) {
    category = group
    openArticleId = null
  }
</script>

<svelte:window onkeydown={event => {
  if (searchOpen && event.key === 'Escape') {
    query = ''
    searchOpen = false
  }
}} />

<div class="live-screen" data-node-id="12:1620">
  <div class="live-layout">
    <LiveHeader />

    <DiscussionChart {onCategoryChange} />

    <section class="articles-container" data-node-id="33:2963" aria-label="Articoli più discussi">
      <div class="articles-heading" data-node-id="33:2966">
        <SearchField
          bind:value={query}
          bind:editing={searchOpen}
          placeholder="cerca un articolo"
          label="Cerca negli articoli della sezione {category.name}"
          onSubmit={focusResults}
        />
      </div>
      {#if visibleArticles.length}
        <ul class="articles-list" bind:this={results}>
          {#each visibleArticles as article, index (article.number)}
            <DiscussionArticle
              {...article}
              nodeId={rowNodes[index]}
              expanded={openArticleId === article.number}
              onToggle={() => (openArticleId = openArticleId === article.number ? null : article.number)}
            />
          {/each}
        </ul>
      {:else}
        <p role="status" tabindex="-1" bind:this={results}>Nessun articolo trovato in {category.name}.</p>
      {/if}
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
    --article-gap: var(--spacing-xs);
    container: live-panel / inline-size;
    padding-block: var(--spacing-l) var(--spacing-m);
    padding-inline: var(--spacing-m);
  }
fai 
  .articles-heading {
    --search-spacing: calc(2 * var(--article-gap));
  }

  .articles-list {
    display: flex;
    flex-direction: column;
    gap: var(--article-gap);
    margin: 0;
    padding: 0;
    list-style: none;
  }
</style>
