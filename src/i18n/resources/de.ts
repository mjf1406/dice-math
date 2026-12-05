import type { TranslationCatalog } from "./en";

const de = {
  common: {
    toggleTheme: "Thema umschalten",
    chooseLanguage: "Sprache wählen",
    decreaseValue: "Verringern",
    increaseValue: "Erhöhen",
    github: "GitHub",
    copyright: "© {{year}} {{appName}}.",
    close: "Schließen",
    toggleSidebar: "Seitenleiste umschalten",
  },
  dice: {
    pageTitle: "Würfelwahrscheinlichkeiten",
    pageDescription: "Genaue Chancen für faire Würfel.",
    calculate: "Berechnen",
    formula: "Formel",
    specificPlain:
      "Diese Seite zeigt die Chance, dass eine Seite mindestens einmal erscheint. Gib ein, wie viele Würfel du wirfst und wie viele Seiten jeder Würfel hat. Wähle dann Berechnen. Bei 2 Würfeln mit 20 Seiten liegt die Chance auf mindestens eine 20 bei 9,75 %.",
    greaterPlain:
      "Diese Seite zeigt die Chance, dass mindestens ein Würfel eine Zahl zeigt, die du wählst, oder eine höhere Zahl. Gib die Würfelzahl, die Seitenzahl und die niedrigste Zahl ein, die zählt. Wähle dann Berechnen. Bei 2 Würfeln mit 20 Seiten liegt die Chance, dass mindestens einer 15 oder höher zeigt, bei 51 %.",
    complexPlain:
      "Diese Seite zeigt die Chance, dass mehrere Würfel jeweils eine Zahl zeigen, die du wählst, oder eine höhere Zahl. Wähle mindestens, wenn so viele Würfel oder mehr zählen sollen. Wähle genau, wenn nur diese Anzahl zählen soll. Gib die Würfelzahl, die Seitenzahl, die niedrigste Zahl, die zählt, und wie viele Würfel sie erreichen müssen, ein. Wähle dann Berechnen. Bei 6 Würfeln mit 20 Seiten liegt die Chance, dass mindestens 2 eine 15 oder höher zeigen, bei 57,98 %.",
    faceCountPlain:
      "Diese Seite zeigt die Chance, dass eine Seite, die du wählst, auf genau einer bestimmten Anzahl Würfel erscheint, oder auf mindestens so vielen. Jede Seite ist gleich wahrscheinlich. Wähle mindestens, wenn so viele Würfel oder mehr zählen sollen. Wähle genau, wenn nur diese Anzahl zählen soll. Bei 4 Würfeln mit 20 Seiten liegt die Chance auf genau 3 Einsen bei 0,0475 %.",
    sumPlain:
      "Diese Seite zeigt die Chance, dass die Würfel eine Summe ergeben, die du wählst, oder diese Summe oder mehr. Du kannst eine feste Zahl addieren oder abziehen. Wenn du bei der höchsten Seite neu würfelst, wird jeder zusätzliche Wurf addiert. Zusätzliche Würfe enden nach 10. Die Seite zeigt auch die mittlere Summe. Bei 2 Würfeln mit 6 Seiten und ohne Zusatz liegt die Chance auf genau 7 bei 16,67 %. Die mittlere Summe ist 7.",
    keepPlain:
      "Diese Seite zeigt die Chance, dass die Würfel, die du behältst, eine Zahl erreichen, die du wählst. Du kannst den höchsten Würfel behalten, den niedrigsten behalten oder die niedrigsten weglegen und den Rest addieren. Weglegen geht für bis zu 12 Würfel mit bis zu 12 Seiten. Bei 2 Würfeln mit 20 Seiten liegt die Chance, dass der höhere Würfel 15 oder mehr zeigt, bei 51 %.",
    againstPlain:
      "Diese Seite vergleicht zwei Würfe. Sie zeigt die Chance, dass die erste Summe höher ist, die Chance, dass die Summen gleich sind, und die Chance, dass die erste Summe niedriger ist. Jeder Wurf hat eigene Würfel, Seiten und eine Zahl, die du addierst oder abziehst. Ein 6-seitiger Würfel gegen einen anderen, ohne Zusatz: Die erste Summe ist in 41,67 % der Fälle höher, und die Summen sind in 16,67 % der Fälle gleich.",
    untilPlain:
      "Diese Seite zeigt, wie viele Würfe nötig sind, bis eine Seite erscheint. Jede Seite ist gleich wahrscheinlich, deshalb gibst du nur die Seitenzahl ein. Die mittlere Wurfzahl entspricht der Seitenzahl. Bei einem Würfel mit 20 Seiten ist die mittlere Wartezeit 20 Würfe. Nach 14 Würfen liegt die Chance bei 50 %. Nach 45 Würfen liegt sie bei 90 %.",
    specificWhen: "Nutze dies, wenn eine gewählte Seite erscheinen soll.",
    greaterWhen: "Nutze dies, wenn ein Würfel eine Zahl oder mehr zeigen soll.",
    complexWhen: "Nutze dies, wenn mehrere Würfel eine Zahl oder mehr zeigen sollen.",
    faceCountWhen: "Nutze dies, wenn eine gewählte Seite auf einer festen Zahl von Würfeln erscheinen soll.",
    sumWhen: "Nutze dies, wenn die Würfel eine Summe ergeben sollen.",
    keepWhen: "Nutze dies, wenn du einige Würfel behältst und den Rest weglegst.",
    againstWhen: "Nutze dies, wenn du einen Wurf mit einem anderen vergleichst.",
    untilWhen: "Nutze dies, wenn du auf eine Seite wartest.",
    copyFormula: "Formel kopieren",
    copyLatex: "Als LaTeX kopieren",
    copyWolfram: "Als Wolfram Alpha kopieren",
    copied: "Kopiert",
    rollsLabel: "Würfel (n)",
    sidesLabel: "Seiten (d)",
    targetLabel: "Ziel (o)",
    successesLabel: "Erfolge (k)",
    modeLabel: "Zählweise",
    atLeast: "Mindestens k",
    exactly: "Genau k",
    resultLabel: "Wahrscheinlichkeit",
    fractionLabel: "Bruch",
    oddsLabel: "Quote",
    emptyResult: "Berechnen, um Wahrscheinlichkeit und Diagramm zu sehen.",
    invalidInteger: "Gib eine ganze Zahl ein.",
    rollsRange: "Die Würfelzahl muss zwischen 1 und 200 liegen.",
    sidesRange: "Die Seitenzahl muss zwischen 2 und 1000 liegen.",
    targetRange: "Das Ziel muss zwischen 1 und der Seitenzahl liegen.",
    successesRange: "Die Erfolge müssen zwischen 0 und der Würfelzahl liegen.",
    chartDiceCount: "Würfel",
    chartTarget: "Zielseite",
    chartSuccesses: "Erfolge",
    chartProbability: "Wahrscheinlichkeit",
    chartExactly: "Genau k",
    chartAtLeast: "Mindestens k",
    chartOther: "Andere Anzahlen",
    specificTitle: "Mindestens eine bestimmte Seite",
    specificLead:
      "Berechnet die Wahrscheinlichkeit, dass eine gewählte Seite bei n Würfen eines d-seitigen Würfels mindestens einmal erscheint.",
    specificExample:
      "Zum Beispiel die Wahrscheinlichkeit, mit 2W20 mindestens einmal eine 20 zu würfeln. Trag n als 2 und d als 20 ein. Das Ergebnis ist 9,75 %.",
    greaterTitle: "Mindestens ein Würfel so hoch",
    greaterLead:
      "Berechnet die Wahrscheinlichkeit, mit mindestens einem von n d-seitigen Würfeln o oder höher zu würfeln.",
    greaterExample:
      "Zum Beispiel die Wahrscheinlichkeit, mit 2W20 eine 15 oder höher zu würfeln. Trag n als 2, d als 20 und o als 15 ein. Das Ergebnis ist 51 %.",
    complexTitle: "Wie viele Würfel das Ziel erreichen",
    complexLead:
      "Berechnet die Wahrscheinlichkeit, auf n d-seitigen Würfeln k Ergebnisse von o oder höher zu erhalten. Mindestens k addiert jede genaue Anzahl von k bis n.",
    complexExample:
      "Zum Beispiel die Wahrscheinlichkeit, mit mindestens 2 Würfeln von 6W20 eine 15 oder höher zu würfeln. Trag n als 6, d als 20, o als 15 und k als 2 ein und wähle mindestens k. Der Term für eine genaue Anzahl verwendet n! / (k! · (n − k)!). Die Summe der Anzahlen von 2 bis 6 ist 57,98 %.",
    faceLabel: "Seite",
    faceCountTitle: "Wie viele Würfel eine Seite zeigen",
    faceCountLead:
      "Berechnet die Chance, dass eine gewählte Seite auf genau k Würfeln erscheint, oder auf mindestens k Würfeln. Jede Seite hat dieselbe Chance, 1/d. Mindestens k addiert jede genaue Anzahl von k bis n.",
    faceCountExample:
      "Zum Beispiel genau 3 Einsen auf 4W20. Trag 4 Würfel, 20 Seiten, Seite 1 und 3 Erfolge ein und wähle genau. Das ist 4 × (1/20)^3 × (19/20), also 0,0475 %.",
    modifierLabel: "Modifikator (m)",
    totalLabel: "Summe (t)",
    rollLabel: "Höchste Seite",
    countOnce: "Einmal zählen",
    rollAgain: "Nochmal würfeln und addieren",
    atLeastTotal: "Mindestens die Summe",
    exactlyTotal: "Genau die Summe",
    averageLabel: "Mittlere Summe",
    sumRollsRange: "Die Würfelzahl muss zwischen 1 und 40 liegen.",
    sumSidesRange: "Die Seitenzahl muss zwischen 2 und 100 liegen.",
    modifierRange: "Der Modifikator muss zwischen -1000 und 1000 liegen.",
    totalRange: "Die Summe muss eine Zahl sein, die dieser Wurf erreichen kann.",
    chartTotal: "Summe",
    chartRolls: "Würfe",
    sumTitle: "Summe der Würfel",
    sumLead:
      "Berechnet die Chance, dass n Würfel mit d Seiten plus ein Modifikator genau eine Zahl ergeben oder mindestens diese Zahl. Du kannst auch neu würfeln, wenn ein Würfel seine höchste Seite zeigt, und diesen Wurf addieren. Zusätzliche Würfe enden nach 10.",
    sumExample:
      "Zum Beispiel die Chance, dass 2 Würfel mit 6 Seiten genau 7 ergeben. Trag 2 Würfel, 6 Seiten, Modifikator 0 und Summe 7 ein und wähle genau die Summe. Das Ergebnis ist 16,67 %. Die mittlere Summe ist 7.",
    keepModeLabel: "Welche Würfel",
    keepHighest: "Den höchsten behalten",
    keepLowest: "Den niedrigsten behalten",
    dropLowest: "Den niedrigsten weglassen",
    dropLabel: "Wegzulassende Würfel",
    dropRange: "Lass mindestens 1 Würfel weg und behalte mindestens 1.",
    dropRollsRange: "Beim Weglassen muss die Würfelzahl zwischen 2 und 12 liegen.",
    dropSidesRange: "Beim Weglassen muss die Seitenzahl zwischen 2 und 12 liegen.",
    keepTitle: "Würfel behalten oder weglassen",
    keepLead:
      "Berechnet die Chance, dass die behaltenen Würfel ein Ziel erreichen. Behalte den höchsten, behalte den niedrigsten, oder lass die niedrigsten weg und addiere den Rest. Weglassen geht bis 12 Würfel mit 12 Seiten.",
    keepExample:
      "Zum Beispiel die Chance, dass der höhere von 2 Würfeln mit 20 Seiten 15 oder mehr zeigt. Wähle den höchsten behalten, trag 2 Würfel, 20 Seiten und Ziel 15 ein. Das Ergebnis ist 51 %.",
    firstRoll: "Erster Wurf",
    secondRoll: "Zweiter Wurf",
    higherLabel: "Der erste ist höher",
    tieLabel: "Gleichstand",
    lowerLabel: "Der erste ist niedriger",
    againstTitle: "Ein Wurf gegen einen anderen",
    againstLead:
      "Berechnet die Chance, dass die erste Summe höher ist, die Chance auf Gleichstand und die Chance, dass die erste Summe niedriger ist. Jeder Wurf hat eine Würfelzahl, eine Seitenzahl und einen Modifikator.",
    againstExample:
      "Zum Beispiel ein 6-seitiger Würfel gegen einen anderen 6-seitigen Würfel, beide mit Modifikator 0. Die erste Summe ist in 41,67 % der Fälle höher. Gleichstand gibt es in 16,67 % der Fälle.",
    averageRolls: "Mittlere Würfe",
    rollsForHalf: "Würfe für 50 %",
    rollsForMost: "Würfe für 90 %",
    untilTitle: "Würfe, bis eine Seite erscheint",
    untilLead:
      "Berechnet, wie viele Würfe nötig sind, bis eine gewählte Seite erscheint. Jede Seite hat dieselbe Chance, deshalb gibst du nur die Seitenzahl an. Die mittlere Wurfzahl entspricht der Seitenzahl.",
    untilExample:
      "Zum Beispiel ein Würfel mit 20 Seiten. Die mittlere Wartezeit ist 20 Würfe. 14 Würfe erreichen 50 %, 45 Würfe erreichen 90 %.",
  },
  nav: {
    calculators: "Rechner",
    sidebarDescription: "Links zu jedem Würfelrechner.",
  },
  landing: {
    kicker: "Faire Würfel",
    title: "Genaue Chancen für jeden Wurf",
    lead: "Wähle eine Frage. Gib die Würfel ein. Lies die genaue Chance, den Bruch und die Formel.",
    openFirst: "Rechner öffnen",
    choose: "Rechner wählen",
    stepPick: "Wählen",
    stepPickBody: "Wähle die Frage, die zum Wurf passt.",
    stepEnter: "Eingeben",
    stepEnterBody: "Setze die Würfel, die Seiten und das Ziel.",
    stepRead: "Lesen",
    stepReadBody: "Sieh die Chance, das Diagramm und die Formel.",
    sampleOneFace: "Mindestens eine 20",
    sampleOneFaceMeta: "2W20",
    sampleOneFaceMark: "9,75 %",
    sampleHigh: "15 oder höher",
    sampleHighMeta: "2W20",
    sampleHighMark: "51 %",
    sampleTotal: "Summe 7",
    sampleTotalMeta: "2W6",
    sampleTotalMark: "16,67 %",
    humanBadge: "Mensch",
    aiBadge: "KI",
  },
} satisfies TranslationCatalog;

export default de;
