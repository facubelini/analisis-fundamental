import { useState } from 'react'
import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 9)

function DCFIntuition() {
  const [fcf, setFcf] = useState(100)
  const [growth, setGrowth] = useState(10)
  const [discount, setDiscount] = useState(12)
  const [years] = useState(5)

  const terminalGrowth = 3

  let pv = 0
  let currentFcf = Number(fcf)
  const growthRate = Number(growth) / 100
  const discountRate = Number(discount) / 100
  const details = []

  for (let y = 1; y <= years; y++) {
    currentFcf = currentFcf * (1 + growthRate)
    const pvYear = currentFcf / Math.pow(1 + discountRate, y)
    pv += pvYear
    details.push({ year: y, fcf: currentFcf.toFixed(0), pv: pvYear.toFixed(0) })
  }

  const terminalFcf = currentFcf * (1 + terminalGrowth / 100)
  const terminalValue = terminalFcf / (discountRate - terminalGrowth / 100)
  const pvTerminal = terminalValue / Math.pow(1 + discountRate, years)
  const totalValue = pv + pvTerminal

  const validCalc = discountRate > terminalGrowth / 100 && fcf > 0

  return (
    <div className="my-6 rounded-xl border border-indigo-200 bg-white shadow-sm overflow-hidden">
      <div className="bg-indigo-600 px-5 py-3">
        <h3 className="text-white font-semibold">Calculadora DCF Intuitiva</h3>
        <p className="text-indigo-200 text-xs mt-0.5">Ajustá los valores para ver cómo cambia la valoración</p>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">FCF actual ($)</label>
            <input
              type="range" min="10" max="500" step="10"
              value={fcf} onChange={(e) => setFcf(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="text-center text-sm font-bold text-indigo-700 mt-1">${fcf}M</div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Crecimiento anual (%)</label>
            <input
              type="range" min="0" max="40" step="1"
              value={growth} onChange={(e) => setGrowth(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="text-center text-sm font-bold text-indigo-700 mt-1">{growth}%</div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tasa de descuento (%)</label>
            <input
              type="range" min="5" max="25" step="0.5"
              value={discount} onChange={(e) => setDiscount(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="text-center text-sm font-bold text-indigo-700 mt-1">{discount}%</div>
          </div>
        </div>

        {validCalc ? (
          <>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full text-xs border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-3 py-2 text-left text-gray-600">Año</th>
                    <th className="px-3 py-2 text-right text-gray-600">FCF proyectado ($M)</th>
                    <th className="px-3 py-2 text-right text-gray-600">Valor Presente ($M)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {details.map((d) => (
                    <tr key={d.year} className="hover:bg-gray-50">
                      <td className="px-3 py-1.5 text-gray-700">{d.year}</td>
                      <td className="px-3 py-1.5 text-right text-gray-700">${d.fcf}M</td>
                      <td className="px-3 py-1.5 text-right text-gray-700">${d.pv}M</td>
                    </tr>
                  ))}
                  <tr className="bg-indigo-50">
                    <td className="px-3 py-1.5 text-indigo-700 font-medium">Valor Terminal</td>
                    <td className="px-3 py-1.5 text-right text-indigo-600">${terminalFcf.toFixed(0)}M (a perpetuidad)</td>
                    <td className="px-3 py-1.5 text-right text-indigo-700 font-medium">${pvTerminal.toFixed(0)}M</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="rounded-lg bg-indigo-50 border border-indigo-200 px-5 py-4">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-sm font-medium text-indigo-700">Valor intrínseco estimado:</span>
                <span className="text-3xl font-bold text-indigo-900">${totalValue.toFixed(0)}M</span>
              </div>
              <p className="text-xs text-indigo-600 mt-1">
                VP flujos 5 años: ${pv.toFixed(0)}M + VP Valor Terminal: ${pvTerminal.toFixed(0)}M
                (crec. terminal: {terminalGrowth}%)
              </p>
            </div>
          </>
        ) : (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            La tasa de descuento debe ser mayor que la tasa de crecimiento terminal ({terminalGrowth}%).
          </div>
        )}
      </div>
    </div>
  )
}

export default function Module09() {
  return (
    <LessonLayout
      moduleId={9}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">El problema central: ¿cuánto vale una empresa?</h2>
      <p className="text-gray-700 mb-4">
        Hasta ahora aprendiste a leer e interpretar los estados financieros y los ratios. Ahora viene
        la pregunta más importante: <em>¿cuánto vale realmente la empresa?</em> Existen dos grandes
        enfoques de valoración:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
          <h3 className="font-bold text-indigo-900 mb-2">Valoración Absoluta (DCF)</h3>
          <p className="text-sm text-indigo-700">
            Estima el valor intrínseco proyectando flujos de caja futuros y descontándolos al presente.
            No depende del mercado. Es el enfoque más riguroso pero más sensible a supuestos.
          </p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <h3 className="font-bold text-purple-900 mb-2">Valoración Relativa (Múltiplos)</h3>
          <p className="text-sm text-purple-700">
            Compara la empresa con otras similares usando múltiplos como P/E, EV/EBITDA.
            Más rápido pero depende de que los comparables estén correctamente valorados.
          </p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-4 mb-3">El valor del dinero en el tiempo</h2>
      <p className="text-gray-700 mb-4">
        La base de todo DCF es un principio fundamental:{' '}
        <Tooltip text="Un peso hoy vale más que un peso mañana, porque el de hoy puede invertirse y generar rendimientos. Por eso los flujos de caja futuros se 'descuentan' para convertirlos en valor presente.">
          el valor del dinero en el tiempo
        </Tooltip>
        . Si tenés $100 hoy y los invertís al 10% anual, en un año tenés $110. Por lo tanto,
        $110 en un año equivalen a $100 hoy (con tasa de descuento del 10%).
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-6 font-mono text-sm">
        <div className="text-gray-600">Valor Presente = Flujo Futuro / (1 + tasa de descuento)^años</div>
        <div className="text-gray-500 text-xs mt-1">Ejemplo: $110 en 1 año con 10% de descuento = $110 / 1.10 = $100 hoy</div>
      </div>

      <AlertBox type="key-concept" title="El DCF en 3 pasos">
        <ol className="space-y-1 mt-1 list-decimal list-inside">
          <li><strong>Proyectás</strong> el Free Cash Flow de los próximos 5-10 años.</li>
          <li><strong>Calculás el valor terminal</strong> (lo que vale la empresa de año 10 en adelante).</li>
          <li><strong>Descontás</strong> todos esos flujos al presente usando la tasa de descuento (WACC o tasa exigida).</li>
        </ol>
        La suma de todos esos valores presentes es el valor intrínseco de la empresa.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">La tasa de descuento: tu retorno mínimo exigido</h2>
      <p className="text-gray-700 mb-4">
        La{' '}
        <Tooltip text="La tasa de descuento en un DCF representa el retorno mínimo que exigís por el riesgo que asumís al invertir. A mayor riesgo del negocio, mayor tasa. Esto reduce el valor presente de los flujos futuros.">
          tasa de descuento
        </Tooltip>{' '}
        es uno de los dos parámetros más sensibles del DCF (el otro es el crecimiento esperado).
        Si usás una tasa del 8%, la empresa vale mucho más que si usás 15%. Refleja tanto el
        costo del capital de la empresa (WACC) como el retorno mínimo que vos, como inversor, exigís.
      </p>

      <AlertBox type="warning" title="La gran debilidad del DCF: la hipersensibilidad">
        Un cambio de solo 1% en la tasa de descuento o en la tasa de crecimiento puede cambiar
        el valor estimado en un 20-40%. Por eso los analistas profesionales siempre hacen análisis
        de sensibilidad: calculan el valor bajo múltiples escenarios (optimista, base, pesimista)
        y derivan un rango de valoración, no un número exacto.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Valor Terminal: la parte más importante</h2>
      <p className="text-gray-700 mb-4">
        En la mayoría de los DCF, el{' '}
        <Tooltip text="El valor de todos los flujos de caja desde el año final de proyección hasta el infinito. Suele representar el 60-80% del valor total de la empresa en un DCF.">
          valor terminal
        </Tooltip>{' '}
        representa el 60-80% del valor total. Se calcula con la fórmula de Gordon:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-6 font-mono text-sm">
        <div className="text-gray-600">Valor Terminal = FCF último año × (1 + g) / (tasa − g)</div>
        <div className="text-gray-500 text-xs mt-1">donde g = tasa de crecimiento perpetuo (generalmente 2-3%, similar a inflación de largo plazo)</div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">DCF Interactivo: explorá cómo cambia el valor</h2>
      <p className="text-gray-700 mb-4">
        Usá la calculadora para ver cómo el FCF inicial, el crecimiento esperado y la tasa de descuento
        determinan el valor intrínseco. Notá cuánto impacta cambiar la tasa de descuento en 2-3 puntos.
      </p>
      <DCFIntuition />

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Valoración por Múltiplos Comparables</h2>
      <p className="text-gray-700 mb-4">
        La valoración relativa es más rápida y ancla el análisis en lo que el mercado paga hoy por
        empresas similares. Los pasos son:
      </p>
      <ol className="list-decimal list-inside text-gray-700 space-y-2 mb-6 ml-2">
        <li>Identificar empresas comparables (mismo sector, tamaño similar, modelo de negocio parecido).</li>
        <li>Calcular sus múltiplos (P/E, EV/EBITDA, P/S).</li>
        <li>Aplicar el múltiplo promedio/mediana a la métrica de tu empresa objetivo.</li>
        <li>Ajustar por diferencias en crecimiento, márgenes o calidad.</li>
      </ol>

      <ExampleBox
        company="Valoración de AlphaRetail por múltiplos"
        data={[
          { label: 'EBITDA de AlphaRetail', value: '$50M' },
          { label: 'EV/EBITDA mediana de comparables', value: '10x' },
          { label: 'Valor implícito (EV)', value: '$500M', highlight: true },
          { label: '− Deuda Neta de AlphaRetail', value: '$80M' },
          { label: 'Equity Value implícito', value: '$420M', highlight: true },
          { label: 'Acciones en circulación', value: '10M' },
          { label: 'Precio objetivo por acción', value: '$42', highlight: true },
          { label: 'Precio de mercado actual', value: '$30' },
          { label: 'Upside potencial', value: '+40%' },
        ]}
      >
        <p>
          Si los comparables cotizan a 10x EV/EBITDA y AlphaRetail genera $50M de EBITDA,
          su valor implícito es $500M. Restándole la deuda neta ($80M), el valor del equity
          es $420M, o $42 por acción. Con el precio actual en $30, hay un upside del 40%
          si la empresa llega a cotizar como sus pares.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Margen de Seguridad: clave del inversor inteligente</h2>
      <p className="text-gray-700 mb-4">
        Una vez estimado el valor intrínseco, el{' '}
        <Tooltip text="La diferencia entre el valor intrínseco estimado y el precio de compra. Si el valor es $100 y comprás a $70, tu margen de seguridad es 30%. Protege contra errores de estimación.">
          margen de seguridad
        </Tooltip>{' '}
        es el descuento que exigís antes de comprar. Graham lo introdujo como el concepto más
        importante de la inversión:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">Margen de Seguridad = (Valor Intrínseco − Precio) / Valor Intrínseco × 100</div>
      </div>
      <p className="text-gray-700 mb-6">
        Si estimás un valor intrínseco de $100 y el mercado cotiza a $70, tu margen de seguridad
        es 30%. Esto significa que incluso si tu estimación sobrevalúa la empresa en un 15%
        (y el valor real es $85), aun así habrás comprado más barato de lo que vale.
      </p>

      <AlertBox type="tip" title="Cuándo usar DCF vs. Múltiplos">
        <ul className="space-y-1 mt-1">
          <li><strong>DCF:</strong> empresas con FCF predecible, negocios maduros y estables, compañías con larga historia financiera.</li>
          <li><strong>Múltiplos:</strong> cuando hay buenos comparables, cuando el negocio es difícil de proyectar, o como sanity check del DCF.</li>
          <li><strong>Mejor práctica:</strong> usar ambos y comparar. Si dan valores muy distintos, ¿por qué? Eso es donde está el análisis real.</li>
        </ul>
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={9} />
    </LessonLayout>
  )
}
