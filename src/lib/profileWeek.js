import { opinions } from './opinions.js'

export const today = 27

// The profile simulation is anchored to November 2026.
const profileMonth = Date.UTC(2026, 10, 1)
const interventions = new Map([
  [2, 'ritardi-treni'],
  [4, null, 'Fuori dalla scuola manca un attraversamento pedonale. La mattina vedo i bambini passare tra le auto in doppia fila.'],
  [5, null, 'Vorrei che la biblioteca restasse aperta almeno una sera a settimana. Quando esco dal lavoro è già chiusa.'],
  [6, null, 'Ho prenotato il ritiro del vecchio frigorifero online. Mi hanno dato subito una data e sono passati puntuali.'],
  [7, null, 'Al mercato hanno aggiunto una fontanella. Sarebbe utile averne una anche vicino ai giochi dei bambini.'],
  [9, 'carta-identita'],
  [12, null, 'Alla fermata davanti all’ospedale non ci sono panchine. Per mio padre aspettare in piedi anche solo dieci minuti è faticoso.'],
  [14, null, 'Da quando hanno riaperto il ponte posso andare in bici al lavoro in un quarto d’ora. Manca solo un posto sicuro dove lasciarla.'],
  [16, 'stipendi'],
  [18, null, 'Ho scoperto per caso che la mensa scolastica offre tariffe ridotte. Mi sarebbe stato utile saperlo al momento dell’iscrizione.'],
  [19, null, 'Nel mio condominio abbiamo abbassato il riscaldamento di un grado. Vorrei poter confrontare i consumi mese per mese.'],
  [21, null, 'Sabato ho accompagnato mia madre al museo. Con l’ascensore guasto siamo riusciti a visitare solo il piano terra.'],
  [23, 'liste-attesa', 'Per una visita specialistica nel pubblico mi hanno dato otto mesi di attesa.'],
  [25, 'autobus-serali', 'Dopo le otto di sera dal mio paese non parte più nessun autobus.'],
  [26, 'posti-al-nido', 'Nel mio comune i posti al nido finiscono prima che molte famiglie riescano a iscriversi.'],
  [27, 'medico-di-base', 'Nel mio quartiere è sempre più difficile trovare un medico di base.'],
].map(([day, slug, preview]) => {
  const text = opinions.find(opinion => opinion.slug === slug)?.text ?? `“${preview}”`
  return [day, { text, preview: preview ?? text }]
}))

export const weekdays = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica']
const monthFormat = new Intl.DateTimeFormat('it-IT', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export function getMonth(offset) {
  const first = new Date(profileMonth)
  first.setUTCMonth(first.getUTCMonth() + offset)
  const month = monthFormat.format(first)
  const start = (first.getUTCDay() + 6) % 7
  const length = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate()
  const prefix = first.toISOString().slice(0, 7)

  const days = Array.from({ length }, (_, index) => {
    const date = index + 1
    const name = weekdays[(start + index) % 7]
    const isSunday = name === 'Domenica'
    const intervention = offset === 0 && interventions.get(date)
    const hasSpoken = Boolean(intervention)
    const label = `${date} ${month}`
    let emptyMessage = 'Nessuna opinione'
    if (isSunday) emptyMessage = 'Nessun intervento previsto'
    else if (offset > 0 || (offset === 0 && date > today)) emptyMessage = 'Nessuna opinione ancora'

    return {
      date, name, label, isSunday, hasSpoken, emptyMessage,
      key: `${prefix}-${String(date).padStart(2, '0')}`,
      isToday: offset === 0 && date === today,
      opinion: intervention ? { ...intervention, slug: `intervento-${date}`, dayOfMonth: date, date: label } : null,
    }
  })

  return { title: month[0].toUpperCase() + month.slice(1), start, days }
}

export const currentMonth = getMonth(0)
const weekStart = today - 1 - ((currentMonth.start + today - 1) % 7)
export const days = currentMonth.days.slice(weekStart, weekStart + 7)

export function getActivityStats(week, currentDay, previousDays) {
  const activeDays = new Set(previousDays.filter(date => date <= currentDay))
  for (const { date, opinion } of week) {
    if (date <= currentDay && opinion) activeDays.add(date)
  }

  const goalDays = week.filter(day => !day.isSunday)
  const weeklyCount = goalDays.filter(day => activeDays.has(day.date)).length
  let streak = 0
  let longestStreak = 0
  for (let date = 1; date <= currentDay; date++) {
    streak = activeDays.has(date) ? streak + 1 : 0
    longestStreak = Math.max(longestStreak, streak)
  }

  return { streak, longestStreak, monthlyCount: activeDays.size, weeklyCount, weeklyGoal: goalDays.length }
}

const earlierOpinionDays = currentMonth.days.slice(0, weekStart).filter(day => day.hasSpoken).map(day => day.date)
export const activity = getActivityStats(days, today, earlierOpinionDays)
