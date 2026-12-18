// Testo vigente del Senato: https://www.senato.it/istituzione/la-costituzione
import constitutionArticles from './constitutionArticles.json'

const articlesByNumber = new Map(constitutionArticles.map(article => [article.number, article]))
const opinionsPerPoint = 5000

// Dati simulati per ogni colonna: numero dell'articolo, punti, variazione percentuale.
function group(name, data) {
  const columns = data.map(([number, points, change]) => ({
    ...articlesByNumber.get(number),
    points,
    change,
    opinionCount: points * opinionsPerPoint,
  }))
  const ranking = [...columns].sort((a, b) => b.opinionCount - a.opinionCount || a.number - b.number)
  return { name, columns, ranking }
}

export const groups = [
  group('Fondamentali', [
    [1, 7, -3], [7, 2, 1], [8, 3, -2], [9, 5, 0], [10, 9, 6], [11, 1, 4],
  ]),
  group('Civili', [
    [13, 3, 4], [14, 3, 0], [15, 4, -2], [16, 1, 3], [17, 3, -1], [18, 3, 2], [19, 2, -3],
    [20, 4, 0], [21, 6, 8], [22, 1, 1], [24, 2, 5], [25, 1, -2], [27, 1, 0],
  ]),
  group('Etico-sociali', [
    [29, 4, 0], [30, 2, 1], [31, 1, -5], [32, 5, -2], [34, 6, 7],
  ]),
  group('Economici', [
    [36, 3, 2], [37, 7, -3], [39, 1, 1], [40, 10, 9], [41, 1, -2], [43, 4, 0], [44, 2, -1], [45, 3, 4],
  ]),
  group('Politici', [
    [50, 3, -4], [51, 5, 5], [52, 1, 0],
  ]),
]
