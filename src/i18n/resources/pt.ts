import type { TranslationCatalog } from "./en";

const pt = {
  common: {
    toggleTheme: "Alternar tema",
    chooseLanguage: "Escolher idioma",
    decreaseValue: "Diminuir",
    increaseValue: "Aumentar",
    github: "GitHub",
    copyright: "© {{year}} {{appName}}.",
    close: "Fechar",
    toggleSidebar: "Mostrar ou ocultar a barra lateral",
  },
  dice: {
    pageTitle: "Probabilidades de dados",
    pageDescription: "Chances exatas para dados justos.",
    calculate: "Calcular",
    formula: "Fórmula",
    specificPlain:
      "Esta página diz a probabilidade de uma face sair pelo menos uma vez. Introduza quantos dados lança e quantas faces tem cada dado, e escolha Calcular. Com 2 dados de 20 faces, a probabilidade de pelo menos um 20 é 9,75%.",
    greaterPlain:
      "Esta página diz a probabilidade de pelo menos um dado mostrar um número que escolhe, ou um número mais alto. Introduza quantos dados, quantas faces e o número mais baixo que conta, e escolha Calcular. Com 2 dados de 20 faces, a probabilidade de pelo menos um mostrar 15 ou mais é 51%.",
    complexPlain:
      "Esta página diz a probabilidade de vários dados mostrarem cada um um número que escolhe, ou um número mais alto. Escolha pelo menos para contar essa quantidade de dados ou mais. Escolha exatamente para contar só essa quantidade. Introduza quantos dados, quantas faces, o número mais baixo que conta e quantos dados têm de o atingir, e escolha Calcular. Com 6 dados de 20 faces, a probabilidade de pelo menos 2 mostrarem 15 ou mais é 57,98%.",
    faceCountPlain:
      "Esta página diz a probabilidade de uma face que escolhe sair em exatamente um certo número de dados, ou em pelo menos esse número. Cada face tem a mesma probabilidade. Escolha pelo menos para contar essa quantidade de dados ou mais. Escolha exatamente para contar só essa quantidade. Com 4 dados de 20 faces, a probabilidade de exatamente 3 uns é 0,0475%.",
    sumPlain:
      "Esta página diz a probabilidade de os dados somarem um total que escolhe, ou esse total ou mais. Pode somar ou subtrair um número fixo. Se lançar de novo quando um dado mostra a face mais alta, cada lançamento extra é somado. Os lançamentos extra param depois de 10. A página também mostra o total médio. Com 2 dados de 6 faces e nada somado, a probabilidade de exatamente 7 é 16,67%. O total médio é 7.",
    keepPlain:
      "Esta página diz a probabilidade de os dados que guarda chegarem a um número que escolhe. Pode ficar com o dado mais alto, ficar com o mais baixo, ou pôr de lado os mais baixos e somar o resto. Pôr dados de lado funciona até 12 dados, com até 12 faces cada. Com 2 dados de 20 faces, a probabilidade de o mais alto ser 15 ou mais é 51%.",
    againstPlain:
      "Esta página compara dois lançamentos. Mostra a probabilidade de o primeiro total ser mais alto, a probabilidade de os totais serem iguais e a probabilidade de o primeiro total ser mais baixo. Cada lançamento usa os seus dados, faces e um número que soma ou subtrai. Um dado de 6 faces contra outro, sem nada somado: o primeiro total é mais alto 41,67% das vezes, e os totais coincidem 16,67% das vezes.",
    untilPlain:
      "Esta página diz quantos lançamentos são precisos até uma face sair. Cada face tem a mesma probabilidade, por isso só introduz quantas faces tem o dado. O número médio de lançamentos é igual ao número de faces. Num dado de 20 faces, a espera média é de 20 lançamentos. Depois de 14 lançamentos a probabilidade é 50%. Depois de 45 lançamentos é 90%.",
    specificWhen: "Use quando precisa que uma face escolhida saia.",
    greaterWhen: "Use quando precisa que um dado chegue a um número ou mais.",
    complexWhen: "Use quando precisa que vários dados cheguem a um número ou mais.",
    faceCountWhen: "Use quando precisa de uma face escolhida num número fixo de dados.",
    sumWhen: "Use quando precisa que os dados somem um total.",
    keepWhen: "Use quando fica com alguns dados e põe o resto de lado.",
    againstWhen: "Use quando compara um lançamento com outro.",
    untilWhen: "Use quando espera que uma face saia.",
    copyFormula: "Copiar fórmula",
    copyLatex: "Copiar como LaTeX",
    copyWolfram: "Copiar como Wolfram Alpha",
    copied: "Copiado",
    rollsLabel: "Dados (n)",
    sidesLabel: "Faces (d)",
    targetLabel: "Alvo (o)",
    successesLabel: "Sucessos (k)",
    modeLabel: "Contagem",
    atLeast: "Pelo menos k",
    exactly: "Exatamente k",
    resultLabel: "Probabilidade",
    fractionLabel: "Fração",
    oddsLabel: "Cotação",
    emptyResult: "Calcule para ver a probabilidade e o gráfico.",
    invalidInteger: "Introduza um número inteiro.",
    rollsRange: "O número de dados tem de estar entre 1 e 200.",
    sidesRange: "O número de faces tem de estar entre 2 e 1000.",
    targetRange: "O alvo tem de estar entre 1 e o número de faces.",
    successesRange: "Os sucessos têm de estar entre 0 e o número de dados.",
    chartDiceCount: "Dados",
    chartTarget: "Face alvo",
    chartSuccesses: "Sucessos",
    chartProbability: "Probabilidade",
    chartExactly: "Exatamente k",
    chartAtLeast: "Pelo menos k",
    chartOther: "Outras contagens",
    specificTitle: "Pelo menos uma face específica",
    specificLead:
      "Calcula a probabilidade de uma face escolhida aparecer pelo menos uma vez em n lançamentos de um dado de d faces.",
    specificExample:
      "Por exemplo, a probabilidade de sair pelo menos um 20 em 2d20. Introduza n como 2 e d como 20. O resultado é 9,75%.",
    greaterTitle: "Pelo menos um dado assim tão alto",
    greaterLead:
      "Calcula a probabilidade de obter o ou mais em pelo menos um de n dados de d faces.",
    greaterExample:
      "Por exemplo, a probabilidade de sair 15 ou mais em 2d20. Introduza n como 2, d como 20 e o como 15. O resultado é 51%.",
    complexTitle: "Quantos dados atingem o alvo",
    complexLead:
      "Calcula a probabilidade de obter k resultados de o ou mais em n dados de d faces. Pelo menos k soma cada contagem exata de k até n.",
    complexExample:
      "Por exemplo, a probabilidade de sair pelo menos 15 em 2 dados de 6d20. Introduza n como 6, d como 20, o como 15 e k como 2, e escolha pelo menos k. O termo de uma contagem exata usa n! / (k! · (n − k)!). Somar as contagens de 2 a 6 dá 57,98%.",
    faceLabel: "Face",
    faceCountTitle: "Quantos dados mostram uma face",
    faceCountLead:
      "Calcula a probabilidade de uma face escolhida sair em exatamente k dados, ou em pelo menos k dados. Cada face tem a mesma probabilidade, 1/d. Pelo menos k soma cada contagem exata de k até n.",
    faceCountExample:
      "Por exemplo, exatamente 3 uns em 4d20. Introduza 4 dados, 20 faces, face 1 e 3 sucessos, e escolha exatamente. Isso é 4 × (1/20)^3 × (19/20), ou seja, 0,0475%.",
    modifierLabel: "Modificador (m)",
    totalLabel: "Total (t)",
    rollLabel: "Face mais alta",
    countOnce: "Contar uma vez",
    rollAgain: "Lançar de novo e somar",
    atLeastTotal: "Pelo menos o total",
    exactlyTotal: "Exatamente o total",
    averageLabel: "Total médio",
    sumRollsRange: "O número de dados deve estar entre 1 e 40.",
    sumSidesRange: "O número de faces deve estar entre 2 e 100.",
    modifierRange: "O modificador deve estar entre -1000 e 1000.",
    totalRange: "O total deve ser um número que este lançamento pode alcançar.",
    chartTotal: "Total",
    chartRolls: "Lançamentos",
    sumTitle: "Total dos dados",
    sumLead:
      "Calcula a chance de n dados com d faces, mais um modificador, somarem exatamente um número, ou pelo menos esse número. Também pode lançar de novo quando um dado mostra a face mais alta e somar esse lançamento. Os lançamentos extra param após 10.",
    sumExample:
      "Por exemplo, a chance de 2 dados de 6 faces somarem exatamente 7. Introduza 2 dados, 6 faces, modificador 0 e total 7, e escolha exatamente o total. O resultado é 16,67%. O total médio é 7.",
    keepModeLabel: "Quais dados",
    keepHighest: "Ficar com o mais alto",
    keepLowest: "Ficar com o mais baixo",
    dropLowest: "Retirar o mais baixo",
    dropLabel: "Dados a retirar",
    dropRange: "Retire pelo menos 1 dado e fique com pelo menos 1.",
    dropRollsRange: "Ao retirar dados, o número deve estar entre 2 e 12.",
    dropSidesRange: "Ao retirar dados, as faces devem estar entre 2 e 12.",
    keepTitle: "Ficar com dados ou retirá-los",
    keepLead:
      "Calcula a chance de os dados que ficam atingirem um alvo. Fique com o mais alto, fique com o mais baixo, ou retire os mais baixos e some o que resta. Retirar dados vai até 12 dados de 12 faces.",
    keepExample:
      "Por exemplo, a chance de o mais alto de 2 dados de 20 faces ser 15 ou mais. Escolha ficar com o mais alto, introduza 2 dados, 20 faces e alvo 15. O resultado é 51%.",
    firstRoll: "Primeiro lançamento",
    secondRoll: "Segundo lançamento",
    higherLabel: "O primeiro é maior",
    tieLabel: "Empate",
    lowerLabel: "O primeiro é menor",
    againstTitle: "Um lançamento contra outro",
    againstLead:
      "Calcula a chance de o primeiro total ser maior, a chance de empate e a chance de o primeiro total ser menor. Cada lançamento tem um número de dados, um número de faces e um modificador.",
    againstExample:
      "Por exemplo, um dado de 6 faces contra outro dado de 6 faces, com modificador 0 nos dois. O primeiro total é maior 41,67% das vezes. Os totais empatam 16,67% das vezes.",
    averageRolls: "Lançamentos médios",
    rollsForHalf: "Lançamentos para 50%",
    rollsForMost: "Lançamentos para 90%",
    untilTitle: "Lançamentos até aparecer uma face",
    untilLead:
      "Calcula quantos lançamentos são precisos até uma face escolhida aparecer. Cada face tem a mesma chance, por isso só indica o número de faces. O número médio de lançamentos é igual ao número de faces.",
    untilExample:
      "Por exemplo, um dado de 20 faces. A espera média é de 20 lançamentos. São precisos 14 lançamentos para chegar a 50% e 45 lançamentos para chegar a 90%.",
  },
  nav: {
    calculators: "Cálculos",
    sidebarDescription: "Ligações para cada cálculo de dados.",
  },
  landing: {
    kicker: "Dados justos",
    title: "A chance exata de cada lançamento",
    lead: "Escolha uma pergunta. Introduza os dados. Leia a chance exata, a fração e a fórmula.",
    openFirst: "Abrir um cálculo",
    choose: "Escolher um cálculo",
    stepPick: "Escolher",
    stepPickBody: "Escolha a pergunta que corresponde ao lançamento.",
    stepEnter: "Introduzir",
    stepEnterBody: "Indique os dados, as faces e o alvo.",
    stepRead: "Ler",
    stepReadBody: "Veja a chance, o gráfico e a fórmula.",
    sampleOneFace: "Pelo menos um 20",
    sampleOneFaceMeta: "2d20",
    sampleOneFaceMark: "9,75%",
    sampleHigh: "15 ou mais",
    sampleHighMeta: "2d20",
    sampleHighMark: "51%",
    sampleTotal: "Total de 7",
    sampleTotalMeta: "2d6",
    sampleTotalMark: "16,67%",
    humanBadge: "Humano",
    aiBadge: "IA",
  },
} satisfies TranslationCatalog;

export default pt;
