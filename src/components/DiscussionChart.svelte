<script module>
  const assets = import.meta.glob('../assets/live/chart/*.svg', { eager: true, import: 'default' })
  const columnWidth = 8.668

  // Figma columns contain the article number, dot count and rotated label centre.
  const groups = [
    {
      name: 'Principi', x: 14.23,
      columns: [
        [1, 7, 165.92], [7, 2, 166.31], [8, 3, 167.2],
        [9, 5, 167.2], [10, 9, 167.48], [11, 1, 167.59],
      ],
    },
    {
      name: 'Civili', x: 70.69,
      columns: [
        [13, 3, 167.98], [14, 3, 167.98], [15, 4, 167.98], [16, 1, 167.98],
        [17, 3, 167.98], [18, 3, 167.98], [19, 2, 167.98], [20, 4, 168.76],
        [21, 6, 167.98], [22, 1, 168.37], [24, 2, 168.37], [25, 1, 168.37], [27, 1, 168.37],
      ],
    },
    {
      name: 'Etico-sociali', x: 187.82,
      columns: [[29, 4, 167.87], [30, 2, 168.76], [31, 1, 167.98], [32, 5, 167.87], [34, 6, 168.76]],
    },
    {
      name: 'Economici', x: 235.61,
      columns: [
        [36, 3, 168.76], [37, 7, 168.37], [39, 1, 168.76], [40, 10, 168.76],
        [41, 1, 167.98], [43, 4, 168.76], [44, 2, 168.76], [45, 3, 167.87],
      ],
    },
    {
      name: 'Politici', x: 309.4,
      columns: [[50, 3, 168.76], [51, 5, 167.98], [52, 1, 168.37]],
    },
  ]

  // Taller stacks use a different taper. Each row gives the SVG diameter and top edge.
  const shortRows = [
    [8.007, 153.19], [7.473, 144.47], [6.939, 136.28],
    [6.406, 128.63], [5.872, 121.52], [5.338, 114.93],
  ]
  const tallRows = [
    [8.007, 153.19], [7.26, 144.69], [6.512, 136.92], [5.765, 129.91], [5.018, 123.65],
    [4.27, 118.14], [3.523, 113.37], [2.847, 109.27], [2.847, 105.19], [2.847, 101.09],
  ]

  function dots(count) {
    const rows = count > shortRows.length ? tallRows : shortRows
    const violetRows = count >= 6 ? 3 : 1
    return rows.slice(0, count).map(([size, y], index) => {
      const depth = count - index - 1
      const color = depth === 0 ? 'blue' : depth <= violetRows ? 'violet' : 'lilac'
      return { size, y, color, src: assets[`../assets/live/chart/${color}-${size}.svg`] }
    })
  }
</script>

<figure data-node-id="6683:405">
  <svg viewBox="14.23 22 321.174 170" role="img" aria-labelledby="discussion-chart-title">
    <title id="discussion-chart-title">Discussione sugli articoli della Costituzione, suddivisi per ambito</title>
    <defs>
      {#each ['blue', 'violet', 'lilac'] as color}
        <filter id={`chart-${color}`} color-interpolation-filters="sRGB">
          <feFlood class={color} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      {/each}
    </defs>
    {#each groups as group (group.name)}
      {@const width = group.columns.length * columnWidth}
      <g transform={`translate(${group.x} 0)`}>
        {#each group.columns as [article, count, labelY], index (article)}
          <g transform={`translate(${(index + 0.5) * columnWidth} 0)`}>
            <line y1="47.31" y2="161.188" stroke="currentColor" stroke-opacity="0.1" stroke-width="0.445" />
            {#each dots(count) as dot}
              <image href={dot.src} x={-dot.size / 2} y={dot.y} filter={`url(#chart-${dot.color})`} />
            {/each}
            <text class="number" transform={`translate(-0.06 ${labelY}) rotate(-90)`}>{article}</text>
          </g>
        {/each}
        <g class="bracket" stroke-width="0.667">
          <line y1="178.43" x2={width} y2="178.43" />
          <line x1="0.3335" x2="0.3335" y1="175.43" y2="181.658" />
          <line x1={width - 0.3335} x2={width - 0.3335} y1="175.43" y2="181.658" />
        </g>
        <text x={width / 2} y="187.05">{group.name}</text>
      </g>
    {/each}
  </svg>
</figure>

<style>
  figure {
    margin: 0 var(--spacing-m);
  }

  svg {
    display: block;
    inline-size: 100%;
  }

  .blue { flood-color: var(--color2); }
  .violet { flood-color: var(--color3); }
  .lilac { flood-color: var(--color4); }

  text {
    fill: currentColor;
    font-size: 7.117px;
    font-weight: var(--font-weight-bold-css);
    text-anchor: middle;
    dominant-baseline: central;
  }

  .number {
    fill: var(--app-secondary);
    font-size: 5.783px;
    font-weight: var(--font-weight-medium-css);
  }

  .bracket {
    stroke: var(--neutral-900);
  }
</style>
