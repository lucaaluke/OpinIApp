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
    interventionTitle: 'Intervento di sabato',
    text: 'Con un contratto a termine è difficile trovare un proprietario disposto ad affittare.',
  },
  { date: 29, letter: 'D', name: 'Domenica', gradient: true, emptyMessage: 'Nessun provvedimento previsto' },
].map(({ text, ...day }) => {
  const upcoming = day.date > today
  return {
    ...day,
    upcoming,
    opinion: !upcoming && text ? {
      slug: `intervento-${day.date}`,
      dayOfMonth: day.date,
      text,
      date: `${day.date} novembre 2026`,
    } : null,
  }
})
