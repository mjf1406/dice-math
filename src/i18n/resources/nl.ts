import type { TranslationCatalog } from "./en";

const nl = {
  common: {
    toggleTheme: "Thema wisselen",
    chooseLanguage: "Taal kiezen",
    decreaseValue: "Verlagen",
    increaseValue: "Verhogen",
    github: "GitHub",
    copyright: "© {{year}} {{appName}}.",
    close: "Sluiten",
    toggleSidebar: "Zijbalk wisselen",
  },
  dice: {
    pageTitle: "Dobbelsteenkansen",
    pageDescription: "Exacte kansen voor eerlijke dobbelstenen.",
    calculate: "Berekenen",
    formula: "Formule",
    specificPlain:
      "Deze pagina geeft de kans dat één zijde minstens één keer valt. Vul in hoeveel dobbelstenen je gooit en hoeveel zijden elke dobbelsteen heeft, en kies dan Berekenen. Met 2 dobbelstenen van 20 zijden is de kans op minstens één 20 9,75%.",
    greaterPlain:
      "Deze pagina geeft de kans dat minstens één dobbelsteen een getal toont dat je kiest, of een hoger getal. Vul het aantal dobbelstenen, het aantal zijden en het laagste getal dat telt in, en kies dan Berekenen. Met 2 dobbelstenen van 20 zijden is de kans dat minstens één 15 of hoger toont 51%.",
    complexPlain:
      "Deze pagina geeft de kans dat meerdere dobbelstenen elk een getal tonen dat je kiest, of een hoger getal. Kies minstens om dat aantal dobbelstenen of meer te tellen. Kies precies om alleen dat aantal te tellen. Vul het aantal dobbelstenen, het aantal zijden, het laagste getal dat telt en hoeveel dobbelstenen dat moeten halen in, en kies dan Berekenen. Met 6 dobbelstenen van 20 zijden is de kans dat minstens 2 een 15 of hoger tonen 57,98%.",
    faceCountPlain:
      "Deze pagina geeft de kans dat één zijde die je kiest op precies een bepaald aantal dobbelstenen valt, of op minstens dat aantal. Elke zijde is even waarschijnlijk. Kies minstens om dat aantal dobbelstenen of meer te tellen. Kies precies om alleen dat aantal te tellen. Met 4 dobbelstenen van 20 zijden is de kans op precies 3 enen 0,0475%.",
    sumPlain:
      "Deze pagina geeft de kans dat de dobbelstenen een totaal geven dat je kiest, of dat totaal of meer. Je kunt een vast getal optellen of aftrekken. Als je opnieuw gooit wanneer een dobbelsteen de hoogste zijde toont, telt elke extra worp mee. Extra worpen stoppen na 10. De pagina toont ook het gemiddelde totaal. Met 2 dobbelstenen van 6 zijden en niets erbij is de kans op precies 7 16,67%. Het gemiddelde totaal is 7.",
    keepPlain:
      "Deze pagina geeft de kans dat de dobbelstenen die je houdt een getal halen dat je kiest. Je kunt de hoogste dobbelsteen houden, de laagste houden, of de laagste apart leggen en de rest optellen. Apart leggen werkt tot 12 dobbelstenen, met hoogstens 12 zijden elk. Met 2 dobbelstenen van 20 zijden is de kans dat de hogere 15 of meer is 51%.",
    againstPlain:
      "Deze pagina vergelijkt twee worpen. Ze toont de kans dat het eerste totaal hoger is, de kans dat de totalen gelijk zijn, en de kans dat het eerste totaal lager is. Elke worp heeft eigen dobbelstenen, zijden en een getal dat je optelt of aftrekt. Eén dobbelsteen met 6 zijden tegen een andere, met niets erbij: het eerste totaal is 41,67% van de keren hoger, en de totalen zijn 16,67% van de keren gelijk.",
    untilPlain:
      "Deze pagina zegt hoeveel worpen het duurt tot één zijde valt. Elke zijde is even waarschijnlijk, dus je vult alleen het aantal zijden in. Het gemiddelde aantal worpen is gelijk aan het aantal zijden. Bij een dobbelsteen met 20 zijden is de gemiddelde wachttijd 20 worpen. Na 14 worpen is de kans 50%. Na 45 worpen is de kans 90%.",
    specificWhen: "Gebruik dit als één gekozen zijde moet vallen.",
    greaterWhen: "Gebruik dit als één dobbelsteen een getal of hoger moet tonen.",
    complexWhen: "Gebruik dit als meerdere dobbelstenen een getal of hoger moeten tonen.",
    faceCountWhen: "Gebruik dit als één gekozen zijde op een vast aantal dobbelstenen moet vallen.",
    sumWhen: "Gebruik dit als de dobbelstenen een totaal moeten geven.",
    keepWhen: "Gebruik dit als je sommige dobbelstenen houdt en de rest apart legt.",
    againstWhen: "Gebruik dit als je één worp met een andere vergelijkt.",
    untilWhen: "Gebruik dit als je wacht tot één zijde valt.",
    copyFormula: "Formule kopiëren",
    copyLatex: "Kopiëren als LaTeX",
    copyWolfram: "Kopiëren als Wolfram Alpha",
    copied: "Gekopieerd",
    rollsLabel: "Dobbelstenen (n)",
    sidesLabel: "Zijden (d)",
    targetLabel: "Doel (o)",
    successesLabel: "Successen (k)",
    modeLabel: "Telling",
    atLeast: "Minstens k",
    exactly: "Precies k",
    resultLabel: "Kans",
    fractionLabel: "Breuk",
    oddsLabel: "Quote",
    emptyResult: "Bereken om de kans en de grafiek te zien.",
    invalidInteger: "Vul een geheel getal in.",
    rollsRange: "Het aantal dobbelstenen moet tussen 1 en 200 liggen.",
    sidesRange: "Het aantal zijden moet tussen 2 en 1000 liggen.",
    targetRange: "Het doel moet tussen 1 en het aantal zijden liggen.",
    successesRange: "Het aantal successen moet tussen 0 en het aantal dobbelstenen liggen.",
    chartDiceCount: "Dobbelstenen",
    chartTarget: "Doelzijde",
    chartSuccesses: "Successen",
    chartProbability: "Kans",
    chartExactly: "Precies k",
    chartAtLeast: "Minstens k",
    chartOther: "Andere aantallen",
    specificTitle: "Minstens één specifieke zijde",
    specificLead:
      "Berekent de kans dat een gekozen zijde minstens één keer valt bij n worpen met een dobbelsteen met d zijden.",
    specificExample:
      "Bijvoorbeeld de kans op minstens één 20 bij 2d20. Vul n in als 2 en d als 20. Het resultaat is 9,75%.",
    greaterTitle: "Minstens één dobbelsteen zo hoog",
    greaterLead:
      "Berekent de kans dat minstens één van n dobbelstenen met d zijden o of hoger gooit.",
    greaterExample:
      "Bijvoorbeeld de kans op 15 of hoger bij 2d20. Vul n in als 2, d als 20 en o als 15. Het resultaat is 51%.",
    complexTitle: "Hoeveel dobbelstenen het doel halen",
    complexLead:
      "Berekent de kans op k uitkomsten van o of hoger bij n dobbelstenen met d zijden. Minstens k telt elke precieze telling van k tot en met n op.",
    complexExample:
      "Bijvoorbeeld de kans dat minstens 2 dobbelstenen van 6d20 een 15 of hoger gooien. Vul n in als 6, d als 20, o als 15 en k als 2, en kies minstens k. De term voor een precieze telling gebruikt n! / (k! · (n − k)!). De som van de tellingen van 2 tot en met 6 is 57,98%.",
    faceLabel: "Zijde",
    faceCountTitle: "Hoeveel dobbelstenen één zijde tonen",
    faceCountLead:
      "Berekent de kans dat één gekozen zijde op precies k dobbelstenen valt, of op minstens k dobbelstenen. Elke zijde heeft dezelfde kans, 1/d. Minstens k telt elke precieze telling van k tot en met n op.",
    faceCountExample:
      "Bijvoorbeeld precies 3 enen op 4d20. Vul 4 dobbelstenen, 20 zijden, zijde 1 en 3 successen in, en kies precies. Dat is 4 × (1/20)^3 × (19/20), oftewel 0,0475%.",
    modifierLabel: "Modificator (m)",
    totalLabel: "Totaal (t)",
    rollLabel: "Hoogste zijde",
    countOnce: "Eenmaal tellen",
    rollAgain: "Opnieuw gooien en optellen",
    atLeastTotal: "Minstens het totaal",
    exactlyTotal: "Precies het totaal",
    averageLabel: "Gemiddeld totaal",
    sumRollsRange: "Het aantal dobbelstenen moet tussen 1 en 40 liggen.",
    sumSidesRange: "Het aantal zijden moet tussen 2 en 100 liggen.",
    modifierRange: "De modificator moet tussen -1000 en 1000 liggen.",
    totalRange: "Het totaal moet een getal zijn dat deze worp kan halen.",
    chartTotal: "Totaal",
    chartRolls: "Worpen",
    sumTitle: "Totaal van de dobbelstenen",
    sumLead:
      "Berekent de kans dat n dobbelstenen met d zijden, plus een modificator, precies een getal zijn, of minstens dat getal. Je kunt ook opnieuw gooien als een dobbelsteen de hoogste zijde toont en die worp optellen. Extra worpen stoppen na 10.",
    sumExample:
      "Bijvoorbeeld de kans dat 2 dobbelstenen met 6 zijden precies 7 zijn. Vul 2 dobbelstenen, 6 zijden, modificator 0 en totaal 7 in, en kies precies het totaal. Het resultaat is 16,67%. Het gemiddelde totaal is 7.",
    keepModeLabel: "Welke dobbelstenen",
    keepHighest: "De hoogste houden",
    keepLowest: "De laagste houden",
    dropLowest: "De laagste weglaten",
    dropLabel: "Weg te laten dobbelstenen",
    dropRange: "Laat minstens 1 dobbelsteen weg en houd er minstens 1.",
    dropRollsRange: "Bij weglaten moet het aantal dobbelstenen tussen 2 en 12 liggen.",
    dropSidesRange: "Bij weglaten moet het aantal zijden tussen 2 en 12 liggen.",
    keepTitle: "Dobbelstenen houden of weglaten",
    keepLead:
      "Berekent de kans dat de dobbelstenen die je houdt een doel halen. Houd de hoogste, houd de laagste, of laat de laagste weg en tel de rest op. Weglaten gaat tot 12 dobbelstenen met 12 zijden.",
    keepExample:
      "Bijvoorbeeld de kans dat de hoogste van 2 dobbelstenen met 20 zijden 15 of meer is. Kies de hoogste houden, vul 2 dobbelstenen, 20 zijden en doel 15 in. Het resultaat is 51%.",
    firstRoll: "Eerste worp",
    secondRoll: "Tweede worp",
    higherLabel: "De eerste is hoger",
    tieLabel: "Gelijk",
    lowerLabel: "De eerste is lager",
    againstTitle: "De ene worp tegen de andere",
    againstLead:
      "Berekent de kans dat het eerste totaal hoger is, de kans dat de totalen gelijk zijn, en de kans dat het eerste totaal lager is. Elke worp heeft een aantal dobbelstenen, een aantal zijden en een modificator.",
    againstExample:
      "Bijvoorbeeld een dobbelsteen met 6 zijden tegen een andere met 6 zijden, beide met modificator 0. Het eerste totaal is 41,67% van de keren hoger. De totalen zijn 16,67% van de keren gelijk.",
    averageRolls: "Gemiddelde worpen",
    rollsForHalf: "Worpen voor 50%",
    rollsForMost: "Worpen voor 90%",
    untilTitle: "Worpen tot een zijde verschijnt",
    untilLead:
      "Berekent hoeveel worpen nodig zijn tot een gekozen zijde verschijnt. Elke zijde heeft dezelfde kans, dus je vult alleen het aantal zijden in. Het gemiddelde aantal worpen is gelijk aan het aantal zijden.",
    untilExample:
      "Bijvoorbeeld een dobbelsteen met 20 zijden. De gemiddelde wachttijd is 20 worpen. Het duurt 14 worpen om 50% te halen en 45 worpen om 90% te halen.",
  },
  nav: {
    calculators: "Rekenmodules",
    sidebarDescription: "Links naar elke dobbelsteenberekening.",
  },
  landing: {
    kicker: "Eerlijke dobbelstenen",
    title: "De exacte kans van elke worp",
    lead: "Kies een vraag. Vul de dobbelstenen in. Lees de exacte kans, de breuk en de formule.",
    openFirst: "Open een rekenmodule",
    choose: "Kies een rekenmodule",
    stepPick: "Kiezen",
    stepPickBody: "Kies de vraag die bij de worp past.",
    stepEnter: "Invullen",
    stepEnterBody: "Stel de dobbelstenen, de zijden en het doel in.",
    stepRead: "Lezen",
    stepReadBody: "Zie de kans, de grafiek en de formule.",
    sampleOneFace: "Minstens één 20",
    sampleOneFaceMeta: "2d20",
    sampleOneFaceMark: "9,75%",
    sampleHigh: "15 of hoger",
    sampleHighMeta: "2d20",
    sampleHighMark: "51%",
    sampleTotal: "Totaal van 7",
    sampleTotalMeta: "2d6",
    sampleTotalMark: "16,67%",
    humanBadge: "Mens",
    aiBadge: "AI",
  },
} satisfies TranslationCatalog;

export default nl;
