export const today = 27

export const days = [
  { date: 23, letter: 'L', name: 'Lunedì', text: 'Per una visita specialistica nel pubblico mi hanno dato otto mesi di attesa.' },
  { date: 24, letter: 'M', name: 'Martedì', text: 'Lo stipendio è fermo da anni, ma affitto e spesa continuano a salire.' },
  { date: 25, letter: 'M', name: 'Mercoledì', text: 'Dopo le otto di sera dal mio paese non parte più nessun autobus.' },
  { date: 26, letter: 'G', name: 'Giovedì', text: 'Nel mio comune i posti al nido finiscono prima che molte famiglie riescano a iscriversi.' },
  { date: 27, letter: 'V', name: 'Venerdì', text: 'Nel mio quartiere è sempre più difficile trovare un medico di base.' },
  {
    date: 28,
    letter: 'S',
    name: 'Sabato',
    text: 'Con un contratto a termine è difficile trovare un proprietario disposto ad affittare.',
  },
  { date: 29, letter: 'D', name: 'Domenica', isSunday: true, emptyMessage: 'Nessun provvedimento previsto' },
].map(({ text, ...day }) => {
  const upcoming = day.date > today
  return {
    ...day,
    opinion: !upcoming && text ? {
      slug: `intervento-${day.date}`,
      dayOfMonth: day.date,
      text,
      date: `${day.date} novembre 2026`,
    } : null,
  }
})

// Sample days with an opinion in November, before the week shown in the profile.
const earlierOpinionDays = [2, 3, 4, 5, 6, 7, 9, 10, 12, 13, 14, 16, 18, 19, 20, 21]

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

export const activity = getActivityStats(days, today, earlierOpinionDays)
