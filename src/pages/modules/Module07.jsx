import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ReferenceTable from '../../components/course/ReferenceTable.jsx'
import InlineCalculator from '../../components/course/InlineCalculator.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 7)

const rentabilidadRef = [
  { metric: 'Margen Neto', good: '> 15%', neutral: '5–15%', bad: '< 5%', notes: 'Muy variable por sector. Bancos ~20%, Retail ~2-4%, Software ~20-30%.' },
  { metric: 'ROE', good: '> 15%', neutral: '8–15%', bad: '< 8%', notes: 'Buffett busca ROE > 15% sostenido. Ojo con el apalancamiento que puede inflarlo.' },
  { metric: 'ROA', good: '> 8%', neutral: '3–8%', bad: '< 3%', notes: 'Más difícil de inflar que el ROE. Bancos tienen ROA bajo por naturaleza (1-2% ya es bueno).' },
  { metric: 'ROIC', good: '> WACC + 5%', neutral: 'WACC a WACC+5%', bad: '< WACC', notes: 'El rey de los ratios de rentabilidad. ROIC > WACC = creación de valor para el accionista.' },
]

export default function Module07() {
  return (
    <LessonLayout
      moduleId={7}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">¿Por qué medir la rentabilidad?</h2>
      <p className="text-gray-700 mb-4">
        Dos empresas pueden tener la misma ganancia neta en términos absolutos, pero una puede ser
        mucho mejor negocio que la otra. Los{' '}
        <Tooltip text="Métricas que miden qué tan eficientemente una empresa convierte sus recursos (ventas, activos, capital invertido) en ganancias.">
          ratios de rentabilidad
        </Tooltip>{' '}
        permiten hacer comparaciones relativas: miden eficiencia, no tamaño.
      </p>
      <p className="text-gray-700 mb-6">
        El objetivo es identificar empresas que generan altos retornos de forma consistente y sostenible,
        lo que generalmente indica una ventaja competitiva real (moat).
      </p>

      <h2 className="text-xl font-bold text-gray-900 mt-4 mb-3">Márgenes de Rentabilidad</h2>
      <p className="text-gray-700 mb-4">
        Los márgenes miden qué fracción de cada peso de venta se convierte en ganancia en distintos
        niveles de la cascada de resultados:
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Margen</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Fórmula</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-700">¿Qué mide?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-4 py-2 font-medium text-gray-900">Margen Bruto</td>
              <td className="px-4 py-2 font-mono text-xs text-gray-600">(Ventas − COGS) / Ventas</td>
              <td className="px-4 py-2 text-gray-600">Eficiencia productiva y poder de precios</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 font-medium text-gray-900">Margen Operativo (EBIT%)</td>
              <td className="px-4 py-2 font-mono text-xs text-gray-600">EBIT / Ventas</td>
              <td className="px-4 py-2 text-gray-600">Eficiencia operativa total (incluye SG&A)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 font-medium text-gray-900">Margen Neto</td>
              <td className="px-4 py-2 font-mono text-xs text-gray-600">Ganancia Neta / Ventas</td>
              <td className="px-4 py-2 text-gray-600">Lo que queda tras pagar todo</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 font-medium text-gray-900">Margen EBITDA</td>
              <td className="px-4 py-2 font-mono text-xs text-gray-600">EBITDA / Ventas</td>
              <td className="px-4 py-2 text-gray-600">Proxy de flujo de caja operativo</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">ROE: Retorno sobre el Patrimonio</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="Return on Equity. Ganancia Neta dividida el Patrimonio Neto promedio. Mide cuánto gana la empresa por cada peso que los accionistas pusieron.">
          ROE (Return on Equity)
        </Tooltip>{' '}
        mide qué retorno genera la empresa sobre el capital de los accionistas:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">ROE = Ganancia Neta / Patrimonio Neto × 100</div>
      </div>
      <p className="text-gray-700 mb-4">
        Un ROE del 20% significa que por cada $100 de capital propio, la empresa genera $20 de ganancia.
        Warren Buffett busca ROE sostenido por encima del 15%. Pero hay una trampa importante:
      </p>

      <AlertBox type="warning" title="El ROE puede mentir con deuda">
        Si una empresa usa mucha deuda, reduce su patrimonio neto (denominador), inflando el ROE.
        Una empresa con ROE del 50% puede ser fantástica (genera mucho con poco capital) o peligrosa
        (tiene tanta deuda que el patrimonio es mínimo). Siempre complementar el ROE con el análisis
        de la deuda y el ROIC.
      </AlertBox>

      <InlineCalculator
        title="Calculadora ROE"
        inputs={[
          { key: 'ganancia', label: 'Ganancia Neta', unit: '$', placeholder: 'ej: 500000' },
          { key: 'patrimonio', label: 'Patrimonio Neto', unit: '$', placeholder: 'ej: 2000000' },
        ]}
        calculate={({ ganancia, patrimonio }) => (ganancia / patrimonio) * 100}
        resultLabel="ROE"
        resultUnit="%"
        formatResult={(r) => r.toFixed(1) + '%'}
        interpretation={(r) => {
          if (r > 20) return `Excelente ROE (${r.toFixed(1)}%): la empresa genera retornos muy altos sobre el capital propio. Verificar que no esté inflado por exceso de deuda.`
          if (r > 12) return `Buen ROE (${r.toFixed(1)}%): supera el costo de capital histórico del mercado (~10%). El negocio crea valor.`
          if (r > 5) return `ROE moderado (${r.toFixed(1)}%): apenas compensa el costo de capital. Examinar si hay margen de mejora.`
          if (r > 0) return `ROE bajo (${r.toFixed(1)}%): el negocio genera muy poco por el capital invertido.`
          return `ROE negativo (${r.toFixed(1)}%): la empresa destruye valor.`
        }}
      />

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">ROA: Retorno sobre Activos</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="Return on Assets. Ganancia Neta dividida los Activos Totales promedio. Mide cuánto genera la empresa por cada peso en activos, sin importar cómo se financiaron.">
          ROA (Return on Assets)
        </Tooltip>{' '}
        es más difícil de inflar que el ROE porque usa los activos totales en el denominador:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">ROA = Ganancia Neta / Activos Totales × 100</div>
      </div>
      <p className="text-gray-700 mb-6">
        Un ROA de 10% significa que cada $100 de activos genera $10 de ganancia. Las empresas
        tecnológicas o de servicios con pocos activos físicos pueden tener ROA muy alto. Las
        industriales o utilities, con muchos activos fijos, suelen tener ROA más bajo pero predecible.
      </p>

      <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">ROIC: el rey de los ratios de rentabilidad</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="Return on Invested Capital. Mide la rentabilidad sobre el capital realmente invertido en las operaciones del negocio. Elimina distorsiones de la estructura de deuda y el exceso de caja.">
          ROIC (Return on Invested Capital)
        </Tooltip>{' '}
        es la métrica más precisa de rentabilidad porque mide cuánto genera la empresa por cada
        peso que realmente invirtió en sus operaciones:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">ROIC = NOPAT / Capital Invertido × 100</div>
        <div className="text-gray-500 text-xs mt-1">NOPAT = Ganancia Operativa × (1 − tasa de impuesto)</div>
        <div className="text-gray-500 text-xs">Capital Invertido = Patrimonio Neto + Deuda financiera − Caja excedente</div>
      </div>

      <AlertBox type="key-concept" title="ROIC vs. WACC: la prueba definitiva de creación de valor">
        El{' '}
        <span className="font-semibold">WACC (Weighted Average Cost of Capital)</span> es el costo
        promedio del capital de la empresa (mezcla de costo de deuda y costo del equity).
        <br /><br />
        Si <strong>ROIC &gt; WACC</strong>: la empresa genera más de lo que le cuesta su capital.
        Crea valor para el accionista. ✅
        <br />
        Si <strong>ROIC &lt; WACC</strong>: destruye valor aunque muestre ganancias. ❌
        <br /><br />
        Las mejores empresas del mundo (Apple, MSFT, LVMH) mantienen ROIC muy por encima de su WACC
        durante décadas. Eso es el sello de un moat real.
      </AlertBox>

      <ExampleBox
        company="Análisis de rentabilidad: TechCo vs. IndCo"
        data={[
          { label: 'TechCo — Ventas', value: '$500M' },
          { label: 'TechCo — Ganancia Neta', value: '$100M' },
          { label: 'TechCo — Margen Neto', value: '20%', highlight: true },
          { label: 'TechCo — ROE', value: '35%', highlight: true },
          { label: 'TechCo — ROIC', value: '28%' },
          { label: 'TechCo — WACC estimado', value: '10%' },
          { label: 'IndCo — Ventas', value: '$2.000M' },
          { label: 'IndCo — Ganancia Neta', value: '$40M' },
          { label: 'IndCo — Margen Neto', value: '2%' },
          { label: 'IndCo — ROE', value: '8%' },
          { label: 'IndCo — ROIC', value: '6%' },
          { label: 'IndCo — WACC estimado', value: '9%' },
        ]}
      >
        <p>
          IndCo vende cuatro veces más que TechCo, pero es un negocio mucho peor: margen de 2%,
          ROIC del 6% inferior a su WACC del 9% (destruye valor). TechCo, con ROIC del 28% vs.
          WACC del 10%, crea enorme valor por cada peso invertido. En el largo plazo, TechCo
          será un inversión superior aunque cueste más en términos de P/E.
        </p>
      </ExampleBox>

      <ReferenceTable items={rentabilidadRef} />

      <AlertBox type="tip" title="Buscá consistencia, no solo un año bueno">
        Un año de ROE o ROIC excelente puede ser un golpe de suerte. Lo que importa es la
        consistencia durante 5-10 años. Una empresa que mantiene ROIC alto de forma sostenida
        tiene una ventaja competitiva estructural, no accidental.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={7} />
    </LessonLayout>
  )
}
