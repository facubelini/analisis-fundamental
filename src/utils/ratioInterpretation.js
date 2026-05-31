/**
 * Interprets a financial ratio value and returns a status, label, and
 * contextual explanation in Spanish.
 *
 * @param {string} ratioKey - Identifier for the ratio (e.g. 'pe', 'roe')
 * @param {number|null|undefined} value - The computed ratio value
 * @returns {{ status: 'good'|'neutral'|'watch'|'bad'|'na', label: string, explanation: string }}
 */
export function interpretRatio(ratioKey, value) {
  const na = {
    status: 'na',
    label: 'Sin datos',
    explanation: 'No hay datos suficientes para interpretar este indicador.',
  };

  if (value == null || isNaN(value)) return na;

  const v = value;

  switch (ratioKey) {
    case 'pe': {
      if (v < 0)
        return { status: 'bad', label: 'Negativo', explanation: `Un P/E negativo (${fmt(v)}x) indica que la empresa tiene pérdidas, por lo que el ratio carece de significado comparativo.` };
      if (v < 15)
        return { status: 'good', label: 'Potencialmente barato', explanation: `Un P/E de ${fmt(v)}x es bajo; el mercado paga menos de 15 veces las ganancias, lo que puede indicar una acción infravalorada.` };
      if (v < 25)
        return { status: 'neutral', label: 'Razonable', explanation: `Un P/E de ${fmt(v)}x es moderado y refleja una valuación acorde con el promedio histórico del mercado.` };
      return { status: 'bad', label: 'Valuación elevada', explanation: `Un P/E de ${fmt(v)}x es alto; el mercado paga una prima significativa por las ganancias actuales, lo que exige un fuerte crecimiento futuro.` };
    }

    case 'pb': {
      if (v < 0)
        return { status: 'bad', label: 'Negativo', explanation: `Un P/B negativo (${fmt(v)}x) sugiere patrimonio neto negativo, señal de alto apalancamiento o pérdidas acumuladas.` };
      if (v < 1)
        return { status: 'watch', label: 'Bajo valor en libros', explanation: `Un P/B de ${fmt(v)}x significa que la acción cotiza por debajo de su valor contable, lo que puede indicar oportunidad o problemas estructurales.` };
      if (v < 3)
        return { status: 'good', label: 'Razonable', explanation: `Un P/B de ${fmt(v)}x indica que el mercado valora la empresa entre 1 y 3 veces su patrimonio, rango considerado razonable.` };
      return { status: 'neutral', label: 'Relativamente alto', explanation: `Un P/B de ${fmt(v)}x es elevado; el mercado asigna una prima importante sobre los activos netos contables de la empresa.` };
    }

    case 'ps': {
      if (v < 2)
        return { status: 'good', label: 'Bajo', explanation: `Un P/S de ${fmt(v)}x es bajo; el mercado paga menos de 2 veces las ventas anuales, valuación generalmente atractiva.` };
      if (v < 5)
        return { status: 'neutral', label: 'Moderado', explanation: `Un P/S de ${fmt(v)}x es moderado y resulta habitual en empresas con buenos márgenes o expectativas de crecimiento razonables.` };
      return { status: 'bad', label: 'Alto', explanation: `Un P/S de ${fmt(v)}x es elevado; el mercado paga más de 5 veces las ventas, lo que implica altas expectativas de rentabilidad futura.` };
    }

    case 'evEbitda': {
      if (v < 8)
        return { status: 'good', label: 'Barato', explanation: `Un EV/EBITDA de ${fmt(v)}x es bajo; la empresa cotiza a menos de 8 veces su EBITDA, señal de valuación atractiva.` };
      if (v < 15)
        return { status: 'neutral', label: 'Razonable', explanation: `Un EV/EBITDA de ${fmt(v)}x está dentro del rango moderado, consistente con el promedio de muchos sectores.` };
      return { status: 'bad', label: 'Caro', explanation: `Un EV/EBITDA de ${fmt(v)}x es alto; los inversores pagan una prima importante por cada dólar de EBITDA generado.` };
    }

    case 'peg': {
      if (v < 0)
        return { status: 'bad', label: 'Negativo', explanation: `Un PEG negativo (${fmt(v)}) indica crecimiento o P/E negativo, lo que hace inválida la comparación estándar.` };
      if (v < 1)
        return { status: 'good', label: 'Atractivo', explanation: `Un PEG de ${fmt(v)} menor a 1 sugiere que la acción puede estar barata en relación con su tasa de crecimiento esperada.` };
      if (v < 2)
        return { status: 'neutral', label: 'Razonable', explanation: `Un PEG de ${fmt(v)} entre 1 y 2 indica una valuación moderada ajustada por el crecimiento proyectado.` };
      return { status: 'bad', label: 'Caro ajustado por crecimiento', explanation: `Un PEG de ${fmt(v)} superior a 2 sugiere que el precio ya descuenta de forma agresiva el crecimiento futuro esperado.` };
    }

    case 'grossMargin': {
      if (v > 40)
        return { status: 'good', label: 'Alto', explanation: `Un margen bruto del ${fmt(v)}% es elevado, indicando fuerte poder de fijación de precios o bajo costo directo de producción.` };
      if (v > 20)
        return { status: 'neutral', label: 'Moderado', explanation: `Un margen bruto del ${fmt(v)}% es moderado; la empresa retiene una porción razonable de sus ingresos tras los costos directos.` };
      return { status: 'bad', label: 'Bajo', explanation: `Un margen bruto del ${fmt(v)}% es bajo; los costos de producción consumen la mayor parte de los ingresos, limitando la rentabilidad.` };
    }

    case 'operatingMargin': {
      if (v > 15)
        return { status: 'good', label: 'Saludable', explanation: `Un margen operativo del ${fmt(v)}% refleja una operación eficiente que genera beneficios sólidos antes de intereses e impuestos.` };
      if (v > 5)
        return { status: 'neutral', label: 'Moderado', explanation: `Un margen operativo del ${fmt(v)}% es moderado; la empresa cubre sus costos operativos con un margen razonable.` };
      return { status: 'bad', label: 'Bajo o negativo', explanation: `Un margen operativo del ${fmt(v)}% es muy bajo o negativo, lo que indica dificultades para cubrir los gastos operativos con los ingresos actuales.` };
    }

    case 'netMargin': {
      if (v > 10)
        return { status: 'good', label: 'Bueno', explanation: `Un margen neto del ${fmt(v)}% indica que la empresa retiene más de $0.10 de ganancia por cada dólar de ingresos, nivel considerado bueno.` };
      if (v > 3)
        return { status: 'neutral', label: 'Moderado', explanation: `Un margen neto del ${fmt(v)}% es moderado; la empresa es rentable aunque con espacio de mejora en eficiencia.` };
      return { status: 'bad', label: 'Bajo o negativo', explanation: `Un margen neto del ${fmt(v)}% es muy bajo o negativo; la empresa apenas cubre o no cubre todos sus costos e impuestos.` };
    }

    case 'roe': {
      if (v > 15)
        return { status: 'good', label: 'Excelente', explanation: `Un ROE del ${fmt(v)}% indica que la empresa genera más de $0.15 de ganancia por cada dólar de patrimonio de los accionistas, nivel excelente.` };
      if (v > 8)
        return { status: 'neutral', label: 'Aceptable', explanation: `Un ROE del ${fmt(v)}% es aceptable; la empresa retorna una ganancia razonable sobre el capital invertido por los accionistas.` };
      return { status: 'bad', label: 'Baja rentabilidad', explanation: `Un ROE del ${fmt(v)}% es bajo; la empresa genera poca ganancia en relación con el patrimonio neto de sus accionistas.` };
    }

    case 'roa': {
      if (v > 5)
        return { status: 'good', label: 'Bueno', explanation: `Un ROA del ${fmt(v)}% indica que la empresa obtiene más de $0.05 de ganancia por cada dólar de activos totales, uso eficiente de sus recursos.` };
      if (v > 2)
        return { status: 'neutral', label: 'Moderado', explanation: `Un ROA del ${fmt(v)}% es moderado; la empresa obtiene un retorno razonable sobre sus activos totales.` };
      return { status: 'bad', label: 'Bajo', explanation: `Un ROA del ${fmt(v)}% es bajo; los activos de la empresa no generan suficiente rentabilidad, lo que puede indicar ineficiencia operativa.` };
    }

    case 'debtToEquity': {
      if (v < 0.5)
        return { status: 'good', label: 'Conservador', explanation: `Una deuda/patrimonio de ${fmt(v)}x es baja; la empresa financia sus activos mayormente con capital propio, lo que reduce el riesgo financiero.` };
      if (v < 1)
        return { status: 'neutral', label: 'Moderado', explanation: `Una deuda/patrimonio de ${fmt(v)}x es moderada; la empresa tiene un balance razonable entre deuda y capital propio.` };
      if (v < 2)
        return { status: 'watch', label: 'Elevado', explanation: `Una deuda/patrimonio de ${fmt(v)}x es elevada; la empresa depende significativamente de deuda, aumentando su vulnerabilidad a cambios en tasas de interés.` };
      return { status: 'bad', label: 'Alto riesgo', explanation: `Una deuda/patrimonio de ${fmt(v)}x es muy alta; el nivel de apalancamiento representa un riesgo considerable para la solvencia de la empresa.` };
    }

    case 'netDebtEBITDA': {
      if (v < 0)
        return { status: 'good', label: 'Caja neta', explanation: `Una deuda neta/EBITDA de ${fmt(v)}x indica que la empresa tiene más caja que deuda, posición financiera muy sólida.` };
      if (v < 2)
        return { status: 'good', label: 'Sano', explanation: `Una deuda neta/EBITDA de ${fmt(v)}x es baja; la empresa podría cancelar toda su deuda neta en menos de 2 años con su EBITDA actual.` };
      if (v < 3)
        return { status: 'neutral', label: 'Manejable', explanation: `Una deuda neta/EBITDA de ${fmt(v)}x es manejable; la deuda es moderada en relación con la generación operativa de caja.` };
      if (v < 5)
        return { status: 'watch', label: 'Elevado', explanation: `Una deuda neta/EBITDA de ${fmt(v)}x es elevada; la empresa necesitaría varios años de EBITDA para reducir su deuda neta a niveles cómodos.` };
      return { status: 'bad', label: 'Muy alto', explanation: `Una deuda neta/EBITDA de ${fmt(v)}x es muy alta; el nivel de endeudamiento neto puede comprometer la flexibilidad financiera de la empresa.` };
    }

    case 'interestCoverage': {
      if (v > 5)
        return { status: 'good', label: 'Muy cómodo', explanation: `Una cobertura de intereses de ${fmt(v)}x indica que la empresa genera más de 5 veces sus gastos financieros, posición muy holgada.` };
      if (v > 3)
        return { status: 'neutral', label: 'Adecuado', explanation: `Una cobertura de intereses de ${fmt(v)}x es adecuada; la empresa puede cubrir sus compromisos financieros con margen razonable.` };
      if (v > 1.5)
        return { status: 'watch', label: 'Ajustado', explanation: `Una cobertura de intereses de ${fmt(v)}x es ajustada; la empresa cubre sus intereses pero con poco margen ante una caída en resultados.` };
      return { status: 'bad', label: 'Riesgoso', explanation: `Una cobertura de intereses de ${fmt(v)}x es peligrosamente baja; la empresa tiene dificultades para cubrir sus gastos financieros con el resultado operativo.` };
    }

    case 'currentRatio': {
      if (v >= 1.5 && v < 3)
        return { status: 'good', label: 'Saludable', explanation: `Un ratio corriente de ${fmt(v)}x es saludable; la empresa tiene suficientes activos líquidos para cubrir holgadamente sus pasivos de corto plazo.` };
      if (v >= 1)
        return { status: 'neutral', label: 'Aceptable', explanation: `Un ratio corriente de ${fmt(v)}x indica que la empresa puede cubrir sus pasivos corrientes, aunque con margen limitado.` };
      return { status: 'bad', label: 'Tensión de liquidez', explanation: `Un ratio corriente de ${fmt(v)}x es menor a 1; los pasivos corrientes superan a los activos corrientes, señalando posible tensión de liquidez.` };
    }

    case 'quickRatio': {
      if (v > 1)
        return { status: 'good', label: 'Buena liquidez', explanation: `Un ratio rápido de ${fmt(v)}x indica buena liquidez inmediata; la empresa puede cubrir sus deudas de corto plazo sin necesidad de vender inventarios.` };
      if (v > 0.8)
        return { status: 'neutral', label: 'Aceptable', explanation: `Un ratio rápido de ${fmt(v)}x es aceptable; la empresa cubre la mayor parte de sus pasivos corrientes con activos líquidos.` };
      return { status: 'bad', label: 'Liquidez ajustada', explanation: `Un ratio rápido de ${fmt(v)}x es bajo; la empresa podría tener dificultades para atender obligaciones inmediatas sin recurrir a la venta de inventarios.` };
    }

    default:
      return na;
  }
}

/** Format a number to up to 2 decimal places, removing trailing zeros. */
function fmt(v) {
  if (v == null || isNaN(v)) return '—';
  return parseFloat(v.toFixed(2)).toString();
}

export const statusColors = {
  good: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
    dot: 'bg-green-500',
    badge: 'bg-green-100 text-green-800',
  },
  neutral: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-700',
    dot: 'bg-yellow-500',
    badge: 'bg-yellow-100 text-yellow-800',
  },
  watch: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    dot: 'bg-orange-500',
    badge: 'bg-orange-100 text-orange-800',
  },
  bad: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
    dot: 'bg-red-500',
    badge: 'bg-red-100 text-red-800',
  },
  na: {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    text: 'text-gray-500',
    dot: 'bg-gray-400',
    badge: 'bg-gray-100 text-gray-600',
  },
};
