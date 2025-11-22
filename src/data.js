export const theoryData = [
  {
    id: 'present-simple',
    title: 'Present Simple Passive',
    structure: 'am/is/are + past participle',
    usage: [
      'Regelmäßige Handlungen, Fakten, allgemeine Wahrheiten',
      'Wenn etwas generell oder regelmäßig passiert'
    ],
    examples: [
      { en: 'English is spoken in many countries.', de: 'Englisch wird in vielen Ländern gesprochen.' },
      { en: 'The classroom is cleaned every day.', de: 'Das Klassenzimmer wird jeden Tag geputzt.' },
      { en: 'These cars are made in Germany.', de: 'Diese Autos werden in Deutschland hergestellt.' }
    ]
  },
  {
    id: 'present-continuous',
    title: 'Present Continuous Passive',
    structure: 'am/is/are being + past participle',
    usage: [
      'Etwas passiert JETZT GERADE oder in diesem Moment',
      'Temporäre Situationen in der Gegenwart'
    ],
    examples: [
      { en: 'The room is being painted right now.', de: 'Der Raum wird gerade gestrichen.' },
      { en: 'My car is being repaired at the moment.', de: 'Mein Auto wird im Moment repariert.' },
      { en: 'New houses are being built in our street.', de: 'Neue Häuser werden in unserer Straße gebaut.' }
    ]
  },
  {
    id: 'past-simple',
    title: 'Past Simple Passive',
    structure: 'was/were + past participle',
    usage: [
      'Abgeschlossene Handlung in der Vergangenheit',
      'Oft mit Zeitangaben: yesterday, last week, in 2020'
    ],
    examples: [
      { en: 'The book was written in 1999.', de: 'Das Buch wurde 1999 geschrieben.' },
      { en: 'The letters were sent yesterday.', de: 'Die Briefe wurden gestern verschickt.' },
      { en: 'The thief was caught by the police last night.', de: 'Der Dieb wurde letzte Nacht von der Polizei gefasst.' }
    ]
  },
  {
    id: 'past-continuous',
    title: 'Past Continuous Passive',
    structure: 'was/were being + past participle',
    usage: [
      'Etwas war gerade dabei zu passieren zu einem bestimmten Zeitpunkt in der Vergangenheit',
      'Oft unterbrochen durch eine andere Handlung'
    ],
    examples: [
      { en: 'The house was being renovated when we moved in.', de: 'Das Haus wurde gerade renoviert, als wir einzogen.' },
      { en: 'The students were being tested while the fire alarm went off.', de: 'Die Schüler wurden geprüft, als der Feueralarm losging.' },
      { en: 'The car was being washed when it started to rain.', de: 'Das Auto wurde gewaschen, als es anfing zu regnen.' }
    ]
  },
  {
    id: 'present-perfect',
    title: 'Present Perfect Passive',
    structure: 'has/have been + past participle',
    usage: [
      'Handlung in der Vergangenheit mit Verbindung zur Gegenwart',
      'Ergebnis ist jetzt wichtig/sichtbar',
      'Oft mit: just, already, yet, recently, ever, never'
    ],
    examples: [
      { en: 'The homework has been finished.', de: 'Die Hausaufgaben sind erledigt worden.' },
      { en: 'The new bridge has just been opened.', de: 'Die neue Brücke ist gerade eröffnet worden.' },
      { en: 'My bike has been stolen.', de: 'Mein Fahrrad ist gestohlen worden.' }
    ]
  },
  {
    id: 'past-perfect',
    title: 'Past Perfect Passive',
    structure: 'had been + past participle',
    usage: [
      'Handlung war VOR einer anderen Handlung in der Vergangenheit abgeschlossen',
      '"Vorvergangenheit"'
    ],
    examples: [
      { en: 'The email had been sent before I arrived at the office.', de: 'Die E-Mail war gesendet worden, bevor ich im Büro ankam.' },
      { en: 'The tickets had already been sold when we got to the cinema.', de: 'Die Tickets waren schon verkauft, als wir im Kino ankamen.' },
      { en: 'The test had been corrected by the time we came back.', de: 'Der Test war korrigiert, als wir zurückkamen.' }
    ]
  },
  {
    id: 'future-simple',
    title: 'Future Simple Passive',
    structure: 'will be + past participle',
    usage: [
      'Handlung wird in der Zukunft passieren',
      'Pläne, Vorhersagen für die Zukunft'
    ],
    examples: [
      { en: 'The results will be announced next week.', de: 'Die Ergebnisse werden nächste Woche bekannt gegeben.' },
      { en: 'A new school will be built next year.', de: 'Eine neue Schule wird nächstes Jahr gebaut.' },
      { en: 'The package will be delivered tomorrow.', de: 'Das Paket wird morgen geliefert.' }
    ]
  },
  {
    id: 'future-perfect',
    title: 'Future Perfect Passive',
    structure: 'will have been + past participle',
    usage: [
      'Handlung wird bis zu einem bestimmten Zeitpunkt in der Zukunft abgeschlossen sein',
      'Oft mit: by (bis zu), by the time'
    ],
    examples: [
      { en: 'The project will have been completed by Friday.', de: 'Das Projekt wird bis Freitag fertiggestellt sein.' },
      { en: 'All tickets will have been sold by tomorrow.', de: 'Alle Tickets werden bis morgen verkauft sein.' },
      { en: 'The house will have been renovated by next month.', de: 'Das Haus wird bis nächsten Monat renoviert sein.' }
    ]
  }
];

export const exercises = [
  {
    id: 1,
    question: 'English __________ (speak) in Australia.',
    options: ['is spoken', 'is speaking', 'has spoken', 'spoke'],
    correctAnswer: 'is spoken',
    explanation: 'Allgemeine Tatsache/Fakt → Present Simple Passive ("Wird generell gesprochen" = regelmäßig/immer)',
    type: 'mc'
  },
  {
    id: 2,
    question: 'The windows __________ (clean) right now.',
    options: ['are cleaned', 'are being cleaned', 'were cleaned', 'have been cleaned'],
    correctAnswer: 'are being cleaned',
    explanation: '"right now" = genau jetzt → Present Continuous Passive (Signalwort "right now" zeigt: Handlung läuft gerade)',
    type: 'mc'
  },
  {
    id: 3,
    question: 'The letter __________ (send) yesterday.',
    options: ['is sent', 'was sent', 'has been sent', 'had been sent'],
    correctAnswer: 'was sent',
    explanation: '"yesterday" = Vergangenheit, abgeschlossen → Past Simple Passive (Zeitangabe "yesterday" = klare Vergangenheit)',
    type: 'mc'
  },
  {
    id: 4,
    question: 'The car __________ (repair) when I called the garage.',
    options: ['is repaired', 'was repaired', 'was being repaired', 'has been repaired'],
    correctAnswer: 'was being repaired',
    explanation: '"when I called" = laufende Handlung in der Vergangenheit → Past Continuous Passive (Reparatur war im Gange, als etwas anderes passierte)',
    type: 'mc'
  },
  {
    id: 5,
    question: 'The book __________ (translate) into 20 languages recently.',
    options: ['was translated', 'is translated', 'has been translated', 'had been translated'],
    correctAnswer: 'has been translated',
    explanation: '"recently" + Ergebnis ist jetzt wichtig → Present Perfect Passive (Signalwort "recently" und Verbindung zur Gegenwart)',
    type: 'mc'
  },
  {
    id: 6,
    question: 'The homework __________ (finish) before the teacher arrived.',
    options: ['was finished', 'has been finished', 'had been finished', 'is finished'],
    correctAnswer: 'had been finished',
    explanation: '"before the teacher arrived" = vor anderer Vergangenheit → Past Perfect Passive (Zwei Handlungen: Hausaufgaben (zuerst) → Lehrer kam (danach))',
    type: 'mc'
  },
  {
    id: 7,
    question: 'The new museum __________ (open) next month.',
    options: ['is opened', 'will be opened', 'has been opened', 'was opened'],
    correctAnswer: 'will be opened',
    explanation: '"next month" = Zukunft → Future Simple Passive (Zeitangabe "next month" = klare Zukunft)',
    type: 'mc'
  },
  {
    id: 8,
    question: 'All preparations __________ (complete) by next week.',
    options: ['will complete', 'will be completed', 'will have been completed', 'are completed'],
    correctAnswer: 'will have been completed',
    explanation: '"by next week" = bis zu einem Zeitpunkt fertig → Future Perfect Passive ("by" zeigt: bis dahin abgeschlossen)',
    type: 'mc'
  },
  {
    id: 9,
    question: 'Our school __________ (build) in 1985.',
    options: ['is built', 'has been built', 'was built', 'had been built'],
    correctAnswer: 'was built',
    explanation: '"in 1985" = bestimmtes Jahr in Vergangenheit → Past Simple Passive (Konkretes Datum = abgeschlossene Vergangenheit)',
    type: 'mc'
  },
  {
    id: 10,
    question: 'New computers __________ (install) in our classroom at the moment.',
    options: ['are installed', 'were installed', 'are being installed', 'have been installed'],
    correctAnswer: 'are being installed',
    explanation: '"at the moment" = jetzt gerade → Present Continuous Passive (Signalwort "at the moment" = Handlung läuft aktuell)',
    type: 'mc'
  },
  {
    id: 11,
    question: 'By the time the guests arrived, the dinner __________ (already / cook).',
    options: ['was already cooked', 'had already been cooked', 'has already been cooked', 'would be cooked'],
    correctAnswer: 'had already been cooked',
    explanation: 'Past Perfect Passive: Action completed before another past action (guests arrived).',
    type: 'mc'
  },
  {
    id: 12,
    question: 'This theory __________ (debate) by scientists for decades.',
    options: ['is debated', 'was debated', 'has been debated', 'had been debated'],
    correctAnswer: 'has been debated',
    explanation: 'Present Perfect Passive: Started in the past and continues to the present ("for decades").',
    type: 'mc'
  },
  {
    id: 13,
    question: 'If you hadn\'t been late, the tickets __________ (not / sell) to someone else.',
    options: ['would not be sold', 'would not have been sold', 'will not be sold', 'had not been sold'],
    correctAnswer: 'would not have been sold',
    explanation: 'Conditional Type 3 Passive: Hypothetical past situation (would have been + past participle).',
    type: 'mc'
  },
  {
    id: 14,
    question: 'The mystery __________ (never / solve).',
    options: ['will never be solved', 'is never solved', 'has never been solved', 'was never solved'],
    correctAnswer: 'will never be solved',
    explanation: 'Future Simple Passive: Prediction about the future (or general truth about the future state).',
    type: 'mc'
  },
  {
    id: 15,
    question: 'I remember __________ (give) a toy car on my fifth birthday.',
    options: ['being given', 'to be given', 'having been given', 'giving'],
    correctAnswer: 'being given',
    explanation: 'Gerund Passive: "Remember" + ing form refers to a memory. Passive because I received it.',
    type: 'mc'
  },
  {
    id: 16,
    question: 'The new regulations __________ (must / follow) by everyone.',
    options: ['must follow', 'must be followed', 'must have been followed', 'must be following'],
    correctAnswer: 'must be followed',
    explanation: 'Modal Passive: Modal verb (must) + be + past participle.',
    type: 'mc'
  },
  {
    id: 17,
    question: 'He hates __________ (keep) waiting.',
    options: ['to keep', 'being kept', 'to be keeping', 'keeping'],
    correctAnswer: 'being kept',
    explanation: 'Gerund Passive: "Hate" + ing form. Passive because he is the one waiting.',
    type: 'mc'
  },
  {
    id: 18,
    question: 'The document __________ (suppose / sign) yesterday.',
    options: ['is supposed to be signed', 'was supposed to be signed', 'was supposed to sign', 'supposed to be signed'],
    correctAnswer: 'was supposed to be signed',
    explanation: 'Passive Infinitive with "supposed to": Past obligation that might not have happened.',
    type: 'mc'
  },
  {
    id: 19,
    question: 'Nothing __________ (can / do) about it now.',
    options: ['can do', 'can be done', 'could be done', 'could have been done'],
    correctAnswer: 'can be done',
    explanation: 'Modal Passive: Can + be + past participle (Present ability/possibility).',
    type: 'mc'
  },
  {
    id: 20,
    question: 'The fugitive is believed __________ (hide) in the mountains.',
    options: ['to be hiding', 'to hide', 'to have hidden', 'hiding'],
    correctAnswer: 'to be hiding',
    explanation: 'Passive with Reporting Verbs: "Is believed" + continuous infinitive (to be -ing) for current action.',
    type: 'mc'
  },
  {
    id: 21,
    question: 'We expect the work __________ (complete) by next Tuesday.',
    options: ['to complete', 'to be completed', 'completing', 'being completed'],
    correctAnswer: 'to be completed',
    explanation: 'Passive Infinitive: Expect + object + to be + past participle.',
    type: 'mc'
  },
  {
    id: 22,
    question: 'He claims __________ (rob) while walking home.',
    options: ['to be robbed', 'to have been robbed', 'being robbed', 'having been robbed'],
    correctAnswer: 'to have been robbed',
    explanation: 'Perfect Infinitive Passive: "Claims" + to have been + past participle (action happened before the claim).',
    type: 'mc'
  },
  {
    id: 23,
    question: 'The data __________ (analyze) right now by our team.',
    options: ['analyzes', 'is analyzed', 'is being analyzed', 'has been analyzed'],
    correctAnswer: 'is being analyzed',
    explanation: 'Present Continuous Passive: Action happening at the moment of speaking.',
    type: 'mc'
  },
  {
    id: 24,
    question: 'I __________ (should / tell) about the changes earlier.',
    options: ['should tell', 'should be told', 'should have told', 'should have been told'],
    correctAnswer: 'should have been told',
    explanation: 'Modal Perfect Passive: Should + have + been + past participle (Past regret/criticism).',
    type: 'mc'
  },
  {
    id: 25,
    question: 'The ancient city __________ (destroy) by a volcano in 79 AD.',
    options: ['was destroyed', 'has been destroyed', 'had been destroyed', 'was being destroyed'],
    correctAnswer: 'was destroyed',
    explanation: 'Past Simple Passive: Historic event with specific date.',
    type: 'mc'
  },
  {
    id: 26,
    question: 'Not enough money __________ (spend) on education last year.',
    options: ['was spent', 'is spent', 'has been spent', 'had been spent'],
    correctAnswer: 'was spent',
    explanation: 'Past Simple Passive: Specific time in the past ("last year").',
    type: 'mc'
  },
  {
    id: 27,
    question: 'The winner __________ (announce) in five minutes.',
    options: ['is announced', 'will be announced', 'has been announced', 'was announced'],
    correctAnswer: 'will be announced',
    explanation: 'Future Simple Passive: Prediction/Schedule in near future.',
    type: 'mc'
  },
  {
    id: 28,
    question: 'This song __________ (hear) on the radio all the time.',
    options: ['is heard', 'was heard', 'has been heard', 'is being heard'],
    correctAnswer: 'is heard',
    explanation: 'Present Simple Passive: General truth/frequency ("all the time").',
    type: 'mc'
  },
  {
    id: 29,
    question: 'The cake __________ (eat) before the party even started.',
    options: ['was eaten', 'has been eaten', 'had been eaten', 'is eaten'],
    correctAnswer: 'had been eaten',
    explanation: 'Past Perfect Passive: Action completed before another past event ("party started").',
    type: 'mc'
  },
  {
    id: 30,
    question: 'Your application __________ (consider) at the moment.',
    options: ['is considered', 'is being considered', 'has been considered', 'was considered'],
    correctAnswer: 'is being considered',
    explanation: 'Present Continuous Passive: Action in progress ("at the moment").',
    type: 'mc'
  }
];

export const inputExercises = [
  {
    id: 1,
    sentencePart1: 'The letter',
    sentencePart2: 'yesterday. (write)',
    correctAnswer: 'was written',
    hint: 'Past Simple Passive (yesterday)'
  },
  {
    id: 2,
    sentencePart1: 'The house',
    sentencePart2: 'right now. (clean)',
    correctAnswer: 'is being cleaned',
    hint: 'Present Continuous Passive (right now)'
  },
  {
    id: 3,
    sentencePart1: 'My bike',
    sentencePart2: 'last night. (steal)',
    correctAnswer: 'was stolen',
    hint: 'Past Simple Passive (last night)'
  },
  {
    id: 4,
    sentencePart1: 'The decision',
    sentencePart2: 'yet. (not make)',
    correctAnswer: 'has not been made',
    hint: 'Present Perfect Passive (yet)'
  },
  {
    id: 5,
    sentencePart1: 'A new bridge',
    sentencePart2: 'next year. (build)',
    correctAnswer: 'will be built',
    hint: 'Future Simple Passive (next year)'
  }
];
