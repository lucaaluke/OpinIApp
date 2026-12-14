<script>
  import LiveHeader from '../components/LiveHeader.svelte'
  import LiveIcon from '../components/LiveIcon.svelte'
  import SearchField from '../components/SearchField.svelte'
  import chevron from '../assets/live/chevron.svg'

  let { backHref = '#me' } = $props()

  const description = "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley,"
  const emphasis = 'the librarian at St Bride Printing Library in London, took a 1914.'

  const records = [
    {
      id: '44:1201',
      headerId: '61:136',
      descriptionId: '44:1202',
      titleId: '61:134',
      dateId: '44:1203',
      title: 'Articolo 4 - Il diritto al lavoro',
      date: '22/11/2027',
      dateTime: '2027-11-22',
    },
    ...[
      ['44:1204', '44:1205', '44:1206', 12],
      ['61:147', '61:150', '61:151', 17],
      ['61:154', '61:157', '61:158', 23],
      ['61:161', '61:164', '61:165', 31],
      ['61:168', '61:171', '61:172', 46],
    ].map(([id, titleId, dateId, articleNumber]) => ({
      id, titleId, dateId,
      title: `Articolo ${articleNumber}`,
      date: '15/11/2027',
      dateTime: '2027-11-15',
    })),
  ]

  let query = $state('')
  let openRecordId = $state(records[0].id)
  let search = $derived(query.trim().toLocaleLowerCase('it-IT'))
  let visibleRecords = $derived(records.filter(record =>
    [record.title, record.date, description, emphasis].join(' ').toLocaleLowerCase('it-IT').includes(search)
  ))

  function syncOpenRecord(id, open) {
    if (open) openRecordId = id
    else if (openRecordId === id) openRecordId = null
  }
</script>

<div class="history-screen" data-node-id="44:1181">
  <LiveHeader title="Provvedimenti passati" section="cronologia" {backHref} backLabel="Torna indietro" />

  <div class="history-content">
    <SearchField
      bind:value={query}
      placeholder="cerca un articolo"
      label="Cerca un articolo"
      nodeIds={{ container: '44:1192', field: '44:1193', input: '44:1194' }}
    />

    {#if visibleRecords.length}
      <ul class="history-list" data-node-id="44:1200" aria-label="Provvedimenti passati">
        {#each visibleRecords as record (record.id)}
          {@const open = openRecordId === record.id}
          <li class="record" data-node-id={record.id}>
            <details name="past-measures" {open} ontoggle={event => syncOpenRecord(record.id, event.currentTarget.open)}>
              <summary class="record-header" data-node-id={record.headerId}>
                <span class="record-label">
                  <strong data-node-id={record.titleId}>{record.title}</strong>
                  {#if !open}
                    <time class="date" datetime={record.dateTime} data-node-id={record.dateId}>{record.date}</time>
                  {/if}
                </span>
                <span class="record-arrow">
                  <LiveIcon asset={chevron} width="18px" height="10px" />
                </span>
              </summary>
              <p class="description" data-node-id={record.descriptionId}>{description} <strong>{emphasis}</strong></p>
              {#if open}
                <time class="date" datetime={record.dateTime} data-node-id={record.dateId}>{record.date}</time>
              {/if}
            </details>
          </li>
        {/each}
      </ul>
    {:else}
      <p class="empty" role="status">Nessun provvedimento trovato.</p>
    {/if}
  </div>
</div>

<style>
  .history-screen {
    max-inline-size: var(--app-layout-width);
    margin-inline: auto;
    color: var(--app-text);
  }

  .history-content {
    padding-inline: var(--spacing-m);
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .record {
    padding: var(--spacing-s) var(--spacing-m);
    border: var(--border-width) solid var(--app-border);
    border-radius: var(--spacing-xl);
    background-color: var(--app-card);
    font-size: var(--font-size-2);
    font-weight: var(--font-weight-light-css);
  }

  .record-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-xs);
    min-block-size: var(--touch-target-min);
  }

  .record-label {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  strong {
    font-weight: var(--font-weight-bold-css);
  }

  .record-arrow {
    display: grid;
    grid-template: 100% / 100%;
    place-items: center;
    flex: none;
    inline-size: 10px;
    block-size: 18px;
  }

  .record-arrow > :global(.live-icon) {
    grid-area: 1 / 1;
    rotate: 90deg;
  }

  summary {
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary:focus-visible {
    outline: var(--border-width) solid var(--app-action);
    outline-offset: var(--spacing-xxs);
  }

  details[open] .record-header {
    min-block-size: 28px;
  }

  details[open] .record-label {
    align-self: flex-start;
  }

  details[open] .record-arrow {
    inline-size: 18px;
  }

  details[open] .record-arrow > :global(.live-icon) {
    rotate: 180deg;
  }

  .description {
    margin: var(--spacing-xs) 0;
  }

  .date {
    color: var(--app-secondary);
  }

  .empty {
    margin: 0;
  }

  @media (prefers-contrast: more), (forced-colors: active) {
    .date {
      color: inherit;
    }
  }
</style>
