// Sample opinions used by the simulation.
export const opinions = [
  ['ritardi-treni', '44:1124', '44:1125', '44:1126',
    'I treni sono sempre in ritardo. Non riesco a organizzare la giornata quando perdo la coincidenza e devo aspettare il treno successivo. Vorrei orari più affidabili e aggiornamenti in tempo reale, soprattutto sulle tratte dei pendolari.'],
  ['liste-attesa', '44:1127', '44:1128', '44:1129',
    'Per una visita specialistica nel pubblico mi hanno dato otto mesi di attesa. Chi può permetterselo va dal privato, mentre tutti gli altri aspettano. Vorrei poter consultare le prime disponibilità anche nelle strutture dei comuni vicini.'],
  ['stipendi', '44:1130', '44:1131', '44:1132',
    'Il mio stipendio è fermo da anni, ma l’affitto e la spesa continuano a salire. La differenza si sente a fine mese, anche facendo attenzione a ogni acquisto. Vorrei che il rinnovo dei contratti tenesse conto di quanto è cambiato il costo della vita.'],
  ['autobus-serali', '44:1169', '44:1170', '44:1171',
    'Dopo le otto di sera dal mio paese non parte più nessun autobus. Chi fa il turno di chiusura deve avere un’auto o chiedere un passaggio. Anche una sola corsa in più aiuterebbe chi lavora fino a tardi.'],
  ['posti-al-nido', '44:1172', '44:1173', '44:1174',
    'Nel mio comune i posti al nido finiscono subito. Nelle settimane in cui aspettiamo la graduatoria, dobbiamo decidere comunque come tornare al lavoro. Mi aiuterebbero più posti e tempi di risposta più chiari.'],
  ['medico-di-base', '44:1175', '44:1176', '44:1177',
    'Nel mio quartiere è difficile trovare un medico di base che accetti nuovi pazienti. Mi hanno proposto uno studio dall’altra parte della città. Per chi si muove a piedi o con i mezzi, anche una visita di controllo diventa complicata.'],
  ['carta-identita', '44:1178', '44:1179', '44:1180',
    'Per rinnovare la carta d’identità ho trovato il primo appuntamento tra due mesi. Sarebbe utile ricevere un avviso quando qualcuno disdice, soprattutto per chi ha bisogno del documento prima della scadenza.'],
].map(([slug, id, textId, dateId, text]) => ({
  slug, id, textId, dateId,
  text: `“${text}”`,
  date: 'Ieri alle 17.51',
}))
