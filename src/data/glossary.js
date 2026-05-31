const glossary = [
  {
    term: "Acción",
    definition:
      "Título que representa una fracción de propiedad de una empresa. El titular de acciones (accionista) tiene derecho a una parte proporcional de los activos y ganancias.",
    moduleId: 1,
    example: "Comprar 10 acciones de Apple significa poseer una fracción diminuta de esa compañía.",
  },
  {
    term: "Activo corriente",
    definition:
      "Activo que se puede convertir en efectivo en menos de un año. Incluye caja, cuentas por cobrar, inventario y otros activos líquidos.",
    moduleId: 4,
    example: "El efectivo en caja y los inventarios de una tienda son activos corrientes.",
  },
  {
    term: "Activo no corriente",
    definition:
      "Activo a largo plazo como maquinaria, propiedades o marcas. No se convierte en efectivo en el corto plazo y forma la base operativa de la empresa.",
    moduleId: 4,
    example: "Las fábricas, los equipos industriales y las patentes son activos no corrientes.",
  },
  {
    term: "Activos totales",
    definition:
      "Suma de todos los bienes y derechos que posee una empresa, tanto corrientes como no corrientes. Representa el total de recursos disponibles.",
    moduleId: 4,
    example:
      "Si una empresa tiene $500M en activos corrientes y $1.500M en activos fijos, sus activos totales son $2.000M.",
  },
  {
    term: "Amortización",
    definition:
      "Distribución del costo de activos intangibles (como patentes, licencias o software) a lo largo del tiempo. Refleja el desgaste o consumo de esos activos.",
    moduleId: 2,
    example:
      "Una patente comprada por $10M con vida útil de 10 años genera $1M de amortización anual.",
  },
  {
    term: "Análisis fundamental",
    definition:
      "Método de valoración que examina los fundamentos financieros y cualitativos de una empresa para determinar su valor intrínseco e identificar oportunidades de inversión.",
    moduleId: 1,
    example:
      "Un analista fundamental estudia los estados financieros, el equipo directivo y el modelo de negocio antes de invertir.",
  },
  {
    term: "Análisis técnico",
    definition:
      "Método que analiza patrones de precio y volumen históricos para predecir movimientos futuros del precio de un activo, sin considerar los fundamentos del negocio.",
    moduleId: 1,
    example:
      "Un trader técnico usa medias móviles y patrones de velas para decidir cuándo comprar o vender.",
  },
  {
    term: "CAPEX (Capital Expenditure)",
    definition:
      "Inversión en activos fijos como maquinaria, edificios o tecnología. Representa el gasto necesario para mantener o expandir la capacidad productiva de la empresa.",
    moduleId: 5,
    example:
      "Una empresa de telecomunicaciones que instala nuevas antenas incurre en CAPEX elevado.",
  },
  {
    term: "Capital de trabajo",
    definition:
      "Diferencia entre activos corrientes y pasivos corrientes. Mide la liquidez operativa y la capacidad de la empresa para financiar sus operaciones diarias.",
    moduleId: 8,
    example:
      "Si los activos corrientes son $200M y los pasivos corrientes $120M, el capital de trabajo es $80M.",
  },
  {
    term: "Costo de ventas (COGS)",
    definition:
      "Costos directamente asociados a la producción de los bienes o servicios vendidos. Incluye materias primas, mano de obra directa y costos de fabricación.",
    moduleId: 3,
    example:
      "Para una empresa de ropa, el COGS incluye la tela, los botones y la mano de obra de costura.",
  },
  {
    term: "Depreciación",
    definition:
      "Distribución del costo de activos tangibles (maquinaria, edificios, vehículos) a lo largo de su vida útil. Refleja el desgaste físico u obsolescencia del activo.",
    moduleId: 2,
    example:
      "Una máquina comprada por $100.000 con vida útil de 10 años genera $10.000 de depreciación anual.",
  },
  {
    term: "Deuda neta",
    definition:
      "Deuda total menos efectivo y equivalentes de caja. Muestra el nivel de endeudamiento real de la empresa, considerando que el efectivo podría cancelar parte de la deuda.",
    moduleId: 8,
    example:
      "Si una empresa tiene $500M de deuda y $200M de caja, su deuda neta es $300M.",
  },
  {
    term: "Devengado",
    definition:
      "Sistema contable donde los ingresos y gastos se reconocen cuando ocurren económicamente, sin importar el momento en que se produce el cobro o pago de efectivo.",
    moduleId: 2,
    example:
      "Una empresa que vende en diciembre pero cobra en enero registra el ingreso en diciembre bajo el criterio devengado.",
  },
  {
    term: "Dividendo",
    definition:
      "Distribución de una parte de las ganancias de la empresa a sus accionistas. Puede pagarse en efectivo o en acciones adicionales.",
    moduleId: 6,
    example:
      "Si una empresa gana $10 por acción y distribuye $4, está pagando un dividendo de $4 por acción.",
  },
  {
    term: "EBIT",
    definition:
      "Ganancias antes de intereses e impuestos. Representa el resultado operativo puro de la empresa, independiente de su estructura de capital y jurisdicción fiscal.",
    moduleId: 3,
    example:
      "Un EBIT de $500M en ingresos de $2.000M implica un margen operativo del 25%.",
  },
  {
    term: "EBITDA",
    definition:
      "Ganancias antes de intereses, impuestos, depreciación y amortización. Es un proxy del flujo de caja operativo y facilita comparaciones entre empresas con distintas estructuras contables.",
    moduleId: 3,
    example:
      "Si el EBIT es $300M y D&A suman $100M, el EBITDA es $400M.",
  },
  {
    term: "EPS (Earnings Per Share)",
    definition:
      "Ganancia neta dividida por la cantidad de acciones en circulación. Indica cuánto beneficio genera la empresa por cada acción.",
    moduleId: 6,
    example:
      "Si la ganancia neta es $1.000M y hay 500M de acciones, el EPS es $2,00 por acción.",
  },
  {
    term: "Estado de flujo de efectivo",
    definition:
      "Informe financiero que muestra de dónde proviene y adónde va el efectivo de la empresa. Se divide en actividades operativas, de inversión y de financiamiento.",
    moduleId: 5,
    example:
      "El estado de flujo de caja revela si una empresa genera efectivo real o solo contable.",
  },
  {
    term: "Estado de resultados",
    definition:
      "Informe financiero que muestra los ingresos, costos y ganancias de una empresa durante un período determinado. También llamado cuenta de pérdidas y ganancias (P&L).",
    moduleId: 3,
    example:
      "El estado de resultados muestra que la empresa facturó $5M, tuvo costos de $3M y ganó $2M.",
  },
  {
    term: "EV (Enterprise Value)",
    definition:
      "Valor total de una empresa incluyendo la deuda neta y el valor de mercado de las acciones. Representa lo que costaría adquirir la empresa en su totalidad.",
    moduleId: 6,
    example:
      "Si la capitalización bursátil es $1.000M y la deuda neta es $200M, el EV es $1.200M.",
  },
  {
    term: "EV/EBITDA",
    definition:
      "Múltiplo de valoración que indica cuántos años de EBITDA equivale el Enterprise Value de la empresa. Permite comparar empresas con diferente estructura de capital.",
    moduleId: 6,
    example:
      "Un EV/EBITDA de 8x significa que el mercado valora la empresa en 8 veces su EBITDA anual.",
  },
  {
    term: "FCF (Free Cash Flow)",
    definition:
      "Flujo de caja operativo menos CAPEX. Representa el efectivo real que genera el negocio y que puede usarse para dividendos, recompras, reducción de deuda o reinversión.",
    moduleId: 5,
    example:
      "Si el flujo operativo es $300M y el CAPEX es $80M, el FCF es $220M.",
  },
  {
    term: "GAAP",
    definition:
      "Generally Accepted Accounting Principles. Principios contables generalmente aceptados en los Estados Unidos, que establecen las normas para la presentación de estados financieros.",
    moduleId: 2,
    example:
      "Las empresas que cotizan en bolsas de EE.UU. deben reportar bajo normas GAAP o indicar las diferencias con sus normas locales.",
  },
  {
    term: "Goodwill",
    definition:
      "Activo intangible que surge cuando una empresa paga más que el valor en libros de otra empresa adquirida. Refleja el valor de la marca, clientes y sinergias esperadas.",
    moduleId: 4,
    example:
      "Si una empresa se compra por $500M pero sus activos netos valen $300M, el goodwill registrado es $200M.",
  },
  {
    term: "Liquidez",
    definition:
      "Capacidad de una empresa para cumplir sus obligaciones financieras de corto plazo utilizando sus activos más líquidos. Es esencial para la sostenibilidad operativa.",
    moduleId: 8,
    example:
      "Una empresa con mucha caja y pocas deudas corrientes tiene alta liquidez.",
  },
  {
    term: "Margen bruto",
    definition:
      "(Ingresos - COGS) / Ingresos. Muestra qué porcentaje de las ventas queda después de cubrir los costos directos de producción, antes de gastos operativos.",
    moduleId: 3,
    example:
      "Si una empresa factura $1.000M y el COGS es $600M, el margen bruto es 40%.",
  },
  {
    term: "Margen de seguridad",
    definition:
      "Diferencia porcentual entre el valor intrínseco estimado y el precio de mercado pagado. Actúa como colchón ante errores de análisis o deterioro del negocio.",
    moduleId: 9,
    example:
      "Si el valor intrínseco estimado es $100 y la acción cotiza a $70, el margen de seguridad es del 30%.",
  },
  {
    term: "Margen neto",
    definition:
      "Ganancia neta dividida por los ingresos totales. Representa la rentabilidad final de la empresa por cada peso de venta, después de todos los costos, intereses e impuestos.",
    moduleId: 3,
    example:
      "Un margen neto del 10% significa que por cada $100 vendidos, la empresa gana $10 netos.",
  },
  {
    term: "Margen operativo",
    definition:
      "EBIT dividido por los ingresos totales. Mide la rentabilidad del negocio central antes de intereses e impuestos, reflejando la eficiencia operativa.",
    moduleId: 3,
    example:
      "Un margen operativo del 20% indica que $0,20 de cada dólar vendido son ganancias operativas.",
  },
  {
    term: "Moat (ventaja competitiva)",
    definition:
      "Barrera duradera que protege a una empresa de la competencia y le permite mantener márgenes y retornos superiores en el tiempo. Puede ser una marca, patentes, costos de cambio o efectos de red.",
    moduleId: 10,
    example:
      "El sistema operativo Windows de Microsoft es un moat gracias a los altos costos de cambio para los usuarios.",
  },
  {
    term: "Múltiplos comparables",
    definition:
      "Método de valoración que estima el valor de una empresa comparando sus ratios financieros (P/E, EV/EBITDA) con los de empresas similares del mismo sector.",
    moduleId: 9,
    example:
      "Si las empresas del sector cotizan a 15x P/E y la empresa analizada gana $5 por acción, el precio objetivo sería $75.",
  },
  {
    term: "P/B (Price-to-Book)",
    definition:
      "Precio de la acción dividido por el valor en libros por acción. Indica si el mercado valora la empresa por encima o por debajo de su valor contable.",
    moduleId: 6,
    example:
      "Un P/B de 2x significa que los inversores pagan el doble del valor contable de los activos netos.",
  },
  {
    term: "P/E (Price-to-Earnings)",
    definition:
      "Precio de la acción dividido por la ganancia por acción (EPS). Es el múltiplo de valoración más utilizado. Indica cuántos años de ganancias paga el mercado por la acción.",
    moduleId: 6,
    example:
      "Un P/E de 20x con EPS de $5 implica un precio de $100 por acción.",
  },
  {
    term: "P/S (Price-to-Sales)",
    definition:
      "Precio de la acción dividido por los ingresos por acción. Útil para valorar empresas sin ganancias positivas, especialmente en sectores de alto crecimiento.",
    moduleId: 6,
    example:
      "Una startup que cotiza a P/S de 10x con ingresos de $100M tiene una capitalización de $1.000M.",
  },
  {
    term: "Pasivo corriente",
    definition:
      "Deuda u obligación financiera que vence en menos de un año. Incluye cuentas por pagar, deuda de corto plazo y porciones corrientes de deuda de largo plazo.",
    moduleId: 4,
    example:
      "Las facturas a pagar a proveedores este mes son un pasivo corriente.",
  },
  {
    term: "Patrimonio neto (equity)",
    definition:
      "Diferencia entre los activos totales y los pasivos totales de una empresa. Representa lo que verdaderamente pertenece a los accionistas.",
    moduleId: 4,
    example:
      "Si los activos son $1.000M y los pasivos $600M, el patrimonio neto es $400M.",
  },
  {
    term: "PEG (Price/Earnings to Growth)",
    definition:
      "P/E dividido por la tasa de crecimiento esperada de las ganancias. Ajusta el múltiplo de valoración por el crecimiento, permitiendo comparar empresas con distintas tasas.",
    moduleId: 6,
    example:
      "Un PEG de 1x con P/E de 20 implica una tasa de crecimiento esperada del 20% anual.",
  },
  {
    term: "Prueba ácida (Quick Ratio)",
    definition:
      "(Activo corriente - inventario) / pasivo corriente. Mide la liquidez inmediata excluyendo el inventario, que puede ser difícil de convertir rápidamente en efectivo.",
    moduleId: 8,
    example:
      "Una prueba ácida de 1,2x indica que la empresa puede cubrir sus pasivos corrientes sin necesidad de vender inventario.",
  },
  {
    term: "Razón corriente (Current Ratio)",
    definition:
      "Activo corriente dividido por pasivo corriente. Mide la capacidad de la empresa para cubrir sus obligaciones de corto plazo con sus activos líquidos.",
    moduleId: 8,
    example:
      "Una razón corriente de 2x significa que por cada $1 de deuda corriente hay $2 de activos corrientes.",
  },
  {
    term: "ROA (Return on Assets)",
    definition:
      "Ganancia neta dividida por los activos totales. Mide la eficiencia con que la empresa utiliza todos sus activos para generar beneficios.",
    moduleId: 7,
    example:
      "Un ROA del 8% significa que la empresa genera $8 de ganancia neta por cada $100 de activos.",
  },
  {
    term: "ROE (Return on Equity)",
    definition:
      "Ganancia neta dividida por el patrimonio neto. Mide la rentabilidad que obtienen los accionistas sobre el capital que han invertido en la empresa.",
    moduleId: 7,
    example:
      "Un ROE del 20% significa que la empresa genera $20 de ganancia por cada $100 de capital accionario.",
  },
  {
    term: "ROIC (Return on Invested Capital)",
    definition:
      "Retorno sobre el capital invertido en el negocio operativo. Mide la eficiencia con que la empresa asigna capital a sus operaciones, excluyendo activos no operativos.",
    moduleId: 7,
    example:
      "Un ROIC del 15% superior al WACC del 8% indica que la empresa crea valor para los accionistas.",
  },
  {
    term: "Tasa de descuento",
    definition:
      "Tasa utilizada en el modelo DCF para traer flujos de caja futuros a valor presente. Refleja el riesgo del negocio y el costo de capital; a mayor riesgo, mayor tasa.",
    moduleId: 9,
    example:
      "Con una tasa de descuento del 10%, $100 recibidos en un año equivalen hoy a $90,91.",
  },
  {
    term: "Valor en libros (Book Value)",
    definition:
      "Valor del patrimonio neto según el balance general. Representa la diferencia entre activos totales y pasivos totales registrados contablemente.",
    moduleId: 4,
    example:
      "Si el valor en libros es $50 por acción y el precio de mercado es $80, el P/B es 1,6x.",
  },
  {
    term: "Valor intrínseco",
    definition:
      "Valor real de una empresa basado en sus fundamentos financieros y cualitativos, independiente del precio de mercado. El análisis fundamental busca identificar discrepancias entre ambos.",
    moduleId: 1,
    example:
      "Si el valor intrínseco calculado es $120 y la acción cotiza a $90, podría ser una oportunidad de compra.",
  },
  {
    term: "WACC",
    definition:
      "Weighted Average Cost of Capital. Costo promedio ponderado de capital. Combina el costo de la deuda y el costo del capital propio según la estructura de financiamiento de la empresa.",
    moduleId: 7,
    example:
      "Una empresa con 50% de deuda al 5% y 50% de equity al 12% tiene un WACC de aproximadamente 8,5%.",
  },
  {
    term: "Yield (dividendo)",
    definition:
      "Dividendo anual por acción dividido por el precio actual de la acción. Expresa el retorno por dividendos como porcentaje de la inversión.",
    moduleId: 6,
    example:
      "Una acción que paga $3 de dividendo anual y cotiza a $60 tiene un yield del 5%.",
  },
];

export default glossary;
