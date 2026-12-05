import type { TranslationCatalog } from "./en";

const es = {
  common: {
    toggleTheme: "Cambiar tema",
    chooseLanguage: "Elegir idioma",
    decreaseValue: "Disminuir",
    increaseValue: "Aumentar",
    github: "GitHub",
    copyright: "© {{year}} {{appName}}.",
    close: "Cerrar",
    toggleSidebar: "Mostrar u ocultar la barra lateral",
  },
  dice: {
    pageTitle: "Probabilidades de dados",
    pageDescription: "Probabilidades exactas para dados justos.",
    calculate: "Calcular",
    formula: "Fórmula",
    specificPlain:
      "Esta página dice la probabilidad de que una cara salga al menos una vez. Escribe cuántos dados tiras y cuántas caras tiene cada dado, y elige Calcular. Con 2 dados de 20 caras, la probabilidad de al menos un 20 es 9,75%.",
    greaterPlain:
      "Esta página dice la probabilidad de que al menos un dado muestre un número que eliges, o uno más alto. Escribe cuántos dados, cuántas caras y el número más bajo que cuenta, y elige Calcular. Con 2 dados de 20 caras, la probabilidad de que al menos uno muestre 15 o más es 51%.",
    complexPlain:
      "Esta página dice la probabilidad de que varios dados muestren cada uno un número que eliges, o uno más alto. Elige al menos para contar esa cantidad de dados o más. Elige exactamente para contar solo esa cantidad. Escribe cuántos dados, cuántas caras, el número más bajo que cuenta y cuántos dados deben llegar a él, y elige Calcular. Con 6 dados de 20 caras, la probabilidad de que al menos 2 muestren 15 o más es 57,98%.",
    faceCountPlain:
      "Esta página dice la probabilidad de que una cara que eliges salga en exactamente cierta cantidad de dados, o en al menos esa cantidad. Todas las caras tienen la misma probabilidad. Elige al menos para contar esa cantidad de dados o más. Elige exactamente para contar solo esa cantidad. Con 4 dados de 20 caras, la probabilidad de exactamente 3 unos es 0,0475%.",
    sumPlain:
      "Esta página dice la probabilidad de que los dados sumen un total que eliges, o ese total o más. Puedes sumar o restar un número fijo. Si vuelves a tirar cuando un dado muestra su cara más alta, cada tirada extra se suma. Las tiradas extra se detienen después de 10. La página también muestra el total medio. Con 2 dados de 6 caras y nada añadido, la probabilidad de exactamente 7 es 16,67%. El total medio es 7.",
    keepPlain:
      "Esta página dice la probabilidad de que los dados que conservas lleguen a un número que eliges. Puedes quedarte con el dado más alto, quedarte con el más bajo, o apartar los más bajos y sumar el resto. Apartar dados funciona con hasta 12 dados, de hasta 12 caras cada uno. Con 2 dados de 20 caras, la probabilidad de que el más alto sea 15 o más es 51%.",
    againstPlain:
      "Esta página compara dos tiradas. Muestra la probabilidad de que el primer total sea más alto, la probabilidad de que los totales coincidan y la probabilidad de que el primer total sea más bajo. Cada tirada usa sus propios dados, caras y un número que sumas o restas. Un dado de 6 caras contra otro, sin nada añadido: el primer total es más alto el 41,67% de las veces, y los totales coinciden el 16,67% de las veces.",
    untilPlain:
      "Esta página dice cuántas tiradas hacen falta hasta que salga una cara. Todas las caras tienen la misma probabilidad, así que solo escribes cuántas caras tiene el dado. El número medio de tiradas es igual al número de caras. En un dado de 20 caras, la espera media es de 20 tiradas. Después de 14 tiradas la probabilidad es 50%. Después de 45 tiradas es 90%.",
    specificWhen: "Úsalo cuando necesitas que salga una cara que elegiste.",
    greaterWhen: "Úsalo cuando necesitas que un dado llegue a un número o más.",
    complexWhen: "Úsalo cuando necesitas que varios dados lleguen a un número o más.",
    faceCountWhen: "Úsalo cuando necesitas una cara elegida en un número fijo de dados.",
    sumWhen: "Úsalo cuando necesitas que los dados sumen un total.",
    keepWhen: "Úsalo cuando te quedas con algunos dados y apartas el resto.",
    againstWhen: "Úsalo cuando comparas una tirada con otra.",
    untilWhen: "Úsalo cuando esperas a que salga una cara.",
    copyFormula: "Copiar fórmula",
    copyLatex: "Copiar como LaTeX",
    copyWolfram: "Copiar como Wolfram Alpha",
    copied: "Copiado",
    rollsLabel: "Dados (n)",
    sidesLabel: "Caras (d)",
    targetLabel: "Objetivo (o)",
    successesLabel: "Éxitos (k)",
    modeLabel: "Recuento",
    atLeast: "Al menos k",
    exactly: "Exactamente k",
    resultLabel: "Probabilidad",
    fractionLabel: "Fracción",
    oddsLabel: "Cuotas",
    emptyResult: "Calcula para ver la probabilidad y el gráfico.",
    invalidInteger: "Escribe un número entero.",
    rollsRange: "El número de dados debe estar entre 1 y 200.",
    sidesRange: "Las caras deben estar entre 2 y 1000.",
    targetRange: "El objetivo debe estar entre 1 y el número de caras.",
    successesRange: "Los éxitos deben estar entre 0 y el número de dados.",
    chartDiceCount: "Dados",
    chartTarget: "Cara objetivo",
    chartSuccesses: "Éxitos",
    chartProbability: "Probabilidad",
    chartExactly: "Exactamente k",
    chartAtLeast: "Al menos k",
    chartOther: "Otros recuentos",
    specificTitle: "Al menos una cara concreta",
    specificLead:
      "Calcula la probabilidad de que una cara elegida aparezca al menos una vez en n tiradas de un dado de d caras.",
    specificExample:
      "Por ejemplo, la probabilidad de sacar al menos un 20 en 2d20. Escribe n como 2 y d como 20. El resultado es 9,75%.",
    greaterTitle: "Al menos un dado así de alto",
    greaterLead:
      "Calcula la probabilidad de obtener o o más en al menos uno de n dados de d caras.",
    greaterExample:
      "Por ejemplo, la probabilidad de sacar 15 o más en 2d20. Escribe n como 2, d como 20 y o como 15. El resultado es 51%.",
    complexTitle: "Cuántos dados alcanzan el objetivo",
    complexLead:
      "Calcula la probabilidad de obtener k resultados de o o más en n dados de d caras. Al menos k suma cada recuento exacto desde k hasta n.",
    complexExample:
      "Por ejemplo, la probabilidad de sacar al menos 15 en 2 dados de 6d20. Escribe n como 6, d como 20, o como 15 y k como 2, y elige al menos k. El término de un recuento exacto usa n! / (k! · (n − k)!). Sumar los recuentos de 2 a 6 da 57,98%.",
    faceLabel: "Cara",
    faceCountTitle: "Cuántos dados muestran una cara",
    faceCountLead:
      "Calcula la probabilidad de que una cara que eliges salga en exactamente k dados, o en al menos k dados. Cada cara tiene la misma probabilidad, 1/d. Al menos k suma cada recuento exacto desde k hasta n.",
    faceCountExample:
      "Por ejemplo, exactamente 3 unos en 4d20. Escribe 4 dados, 20 caras, cara 1 y 3 aciertos, y elige exactamente. Eso es 4 × (1/20)^3 × (19/20), que es 0,0475%.",
    modifierLabel: "Modificador (m)",
    totalLabel: "Total (t)",
    rollLabel: "Cara más alta",
    countOnce: "Contarla una vez",
    rollAgain: "Volver a tirar y sumar",
    atLeastTotal: "Al menos el total",
    exactlyTotal: "Exactamente el total",
    averageLabel: "Total medio",
    sumRollsRange: "El número de dados debe estar entre 1 y 40.",
    sumSidesRange: "Las caras deben estar entre 2 y 100.",
    modifierRange: "El modificador debe estar entre -1000 y 1000.",
    totalRange: "El total debe ser un número que esta tirada pueda alcanzar.",
    chartTotal: "Total",
    chartRolls: "Tiradas",
    sumTitle: "Total de los dados",
    sumLead:
      "Calcula la probabilidad de que n dados de d caras, más un modificador, sumen exactamente un número, o al menos ese número. También puedes volver a tirar cuando un dado muestra su cara más alta y sumar esa tirada. Las tiradas extra se detienen a las 10.",
    sumExample:
      "Por ejemplo, la probabilidad de que 2 dados de 6 caras sumen exactamente 7. Escribe 2 dados, 6 caras, modificador 0 y total 7, y elige exactamente el total. El resultado es 16,67 %. El total medio es 7.",
    keepModeLabel: "Qué dados",
    keepHighest: "Quedarse con el más alto",
    keepLowest: "Quedarse con el más bajo",
    dropLowest: "Quitar el más bajo",
    dropLabel: "Dados que se quitan",
    dropRange: "Quita al menos 1 dado y conserva al menos 1.",
    dropRollsRange: "Al quitar dados, el número debe estar entre 2 y 12.",
    dropSidesRange: "Al quitar dados, las caras deben estar entre 2 y 12.",
    keepTitle: "Quedarse con dados o quitarlos",
    keepLead:
      "Calcula la probabilidad de que los dados que conservas alcancen un objetivo. Quédate con el más alto, quédate con el más bajo, o quita los más bajos y suma lo que queda. Al quitar dados, el máximo es 12 dados de 12 caras.",
    keepExample:
      "Por ejemplo, la probabilidad de que el más alto de 2 dados de 20 caras sea 15 o más. Elige quedarte con el más alto, escribe 2 dados, 20 caras y objetivo 15. El resultado es 51 %.",
    firstRoll: "Primera tirada",
    secondRoll: "Segunda tirada",
    higherLabel: "La primera es mayor",
    tieLabel: "Empate",
    lowerLabel: "La primera es menor",
    againstTitle: "Una tirada contra otra",
    againstLead:
      "Calcula la probabilidad de que el primer total sea mayor, la probabilidad de empate y la probabilidad de que el primer total sea menor. Cada tirada tiene un número de dados, un número de caras y un modificador.",
    againstExample:
      "Por ejemplo, un dado de 6 caras contra otro dado de 6 caras, con modificador 0 en ambos. El primer total es mayor el 41,67 % de las veces. Empatan el 16,67 % de las veces.",
    averageRolls: "Tiradas medias",
    rollsForHalf: "Tiradas para el 50 %",
    rollsForMost: "Tiradas para el 90 %",
    untilTitle: "Tiradas hasta que salga una cara",
    untilLead:
      "Calcula cuántas tiradas hacen falta hasta que aparezca una cara elegida. Todas las caras tienen la misma probabilidad, así que solo indicas el número de caras. El número medio de tiradas es igual al número de caras.",
    untilExample:
      "Por ejemplo, un dado de 20 caras. La espera media es de 20 tiradas. Hacen falta 14 tiradas para llegar al 50 % y 45 tiradas para llegar al 90 %.",
  },
  nav: {
    calculators: "Calculadoras",
    sidebarDescription: "Enlaces a cada calculadora de dados.",
  },
  landing: {
    kicker: "Dados justos",
    title: "La probabilidad exacta de cada tirada",
    lead: "Elige una pregunta. Escribe los dados. Lee la probabilidad exacta, la fracción y la fórmula.",
    openFirst: "Abrir una calculadora",
    choose: "Elige una calculadora",
    stepPick: "Elige",
    stepPickBody: "Elige la pregunta que corresponde a la tirada.",
    stepEnter: "Escribe",
    stepEnterBody: "Indica los dados, las caras y el objetivo.",
    stepRead: "Lee",
    stepReadBody: "Mira la probabilidad, el gráfico y la fórmula.",
    sampleOneFace: "Al menos un 20",
    sampleOneFaceMeta: "2d20",
    sampleOneFaceMark: "9,75%",
    sampleHigh: "15 o más",
    sampleHighMeta: "2d20",
    sampleHighMark: "51%",
    sampleTotal: "Total de 7",
    sampleTotalMeta: "2d6",
    sampleTotalMark: "16,67%",
    humanBadge: "Humano",
    aiBadge: "IA",
  },
} satisfies TranslationCatalog;

export default es;
