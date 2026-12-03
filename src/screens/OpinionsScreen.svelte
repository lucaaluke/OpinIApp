<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import OpinionContent from '../components/OpinionContent.svelte'
  import SearchField from '../components/SearchField.svelte'
  import OpinionDetailScreen from './OpinionDetailScreen.svelte'
  import { opinions } from '../lib/opinions.js'

  let { opinion = null } = $props()

  let query = $state('')
  let search = $derived(query.trim().toLocaleLowerCase('it-IT'))
  let visibleOpinions = $derived(opinions.filter(entry => entry.text.toLocaleLowerCase('it-IT').includes(search)))
</script>

{#if opinion}
  <OpinionDetailScreen {opinion} />
{:else}
  <div class="opinions-screen" data-node-id="44:1080">
    <LiveHeader title="Tutte le opinioni" section="opinioni" backHref="#me" />

    <div class="opinions-content">
      <SearchField
        bind:value={query}
        placeholder="cerca un’opinione"
        label="Cerca un’opinione"
        nodeIds={{ container: '44:1091', field: '44:1092', input: '44:1093' }}
      />

      {#if visibleOpinions.length}
        <ul class="opinions-list" data-node-id="44:1123" aria-label="Opinioni rilasciate">
          {#each visibleOpinions as entry (entry.id)}
            <li data-node-id={entry.id}>
              <a class="opinion" href={'#opinioni/' + entry.slug} data-opinion-link={entry.slug}>
                <OpinionContent opinion={entry} preview />
              </a>
            </li>
          {/each}
        </ul>
      {:else}
        <p class="empty" role="status">Nessuna opinione trovata.</p>
      {/if}
    </div>
  </div>
{/if}

<style>
  .opinions-screen {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
    color: var(--app-text);
  }

  .opinions-content {
    padding-inline: var(--spacing-m);
  }

  .opinions-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .opinion {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    padding: var(--spacing-s) var(--spacing-m);
    border: var(--border-width) solid var(--app-border);
    border-radius: var(--spacing-xl);
    background: var(--app-card);
    color: inherit;
    text-decoration: none;
  }

  .opinion:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }

  .empty {
    margin: 0;
  }
</style>
