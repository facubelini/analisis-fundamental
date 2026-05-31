import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import InlineCalculator from '../../components/course/InlineCalculator.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 3)

export default function Module03() {
  return (
    <LessonLayout
      moduleId={3}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">El Estado de Resultados: de arriba hacia abajo</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="También llamado P&L (Profit and Loss) o estado de pérdidas y ganancias. Muestra los ingresos y gastos de una empresa durante un período (trimestre, año) y cuánta ganancia o pérdida generó.">
          estado de resultados
        </Tooltip>{' '}
        es el informe financiero más conocido y el primero que mira la mayoría de los inversores. Muestra
        cuánto vendió una empresa, cuánto le costó venderlo y cuánto le quedó al final. A diferencia
        del balance, que es una foto estática, el estado de resultados cubre un <em>período de tiempo</em>:
        un trimestre, un semestre o un año fiscal.
      </p>
      <p className="text-gray-700 mb-6">
        Su lógica es simple pero poderosa: arranca con los ingresos totales y va restando distintos
        tipos de gastos en cascada. Cada línea que bajás te dice algo diferente sobre la rentabilidad
        del negocio. Aprender a leerlo de arriba hacia abajo es una de las habilidades más valiosas
        del análisis fundamental.
      </p>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">La cascada de rentabilidad</h2>
      <p className="text-gray-700 mb-4">
        Cada nivel del estado de resultados descuenta una categoría de gasto distinta. El camino desde
        los ingresos brutos hasta la ganancia neta es lo que se llama la <strong>cascada de rentabilidad</strong>:
      </p>

      <div className="my-6 space-y-1">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0" />
          <div className="flex-1 bg-indigo-600 text-white rounded-lg px-4 py-2.5 font-semibold text-sm">
            Ingresos (Revenue) — todo lo que vendió la empresa
          </div>
        </div>
        <div className="pl-4">
          <div className="w-px h-4 bg-indigo-300 ml-0.5" />
        </div>
        <div className="flex items-center gap-3 ml-4">
          <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
          <div className="flex-1 bg-indigo-500 text-white rounded-lg px-4 py-2.5 font-semibold text-sm">
            Ganancia Bruta (Gross Profit) — ingresos menos costo directo de producción (COGS)
          </div>
        </div>
        <div className="pl-8">
          <div className="w-px h-4 bg-indigo-300 ml-0.5" />
        </div>
        <div className="flex items-center gap-3 ml-8">
          <div className="w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0" />
          <div className="flex-1 bg-indigo-400 text-white rounded-lg px-4 py-2.5 font-semibold text-sm">
            EBIT / Resultado Operativo — ganancia bruta menos gastos operativos (ventas, admin, I+D)
          </div>
        </div>
        <div className="pl-12">
          <div className="w-px h-4 bg-indigo-300 ml-0.5" />
        </div>
        <div className="flex items-center gap-3 ml-12">
          <div className="w-2 h-2 rounded-full bg-indigo-300 flex-shrink-0" />
          <div className="flex-1 bg-indigo-300 text-indigo-900 rounded-lg px-4 py-2.5 font-semibold text-sm">
            EBITDA — EBIT mas depreciacion y amortizacion (ajuste no monetario)
          </div>
        </div>
        <div className="pl-16">
          <div className="w-px h-4 bg-indigo-200 ml-0.5" />
        </div>
        <div className="flex items-center gap-3 ml-16">
          <div className="w-2 h-2 rounded-full bg-indigo-200 flex-shrink-0" />
          <div className="flex-1 bg-indigo-100 text-indigo-900 border border-indigo-300 rounded-lg px-4 py-2.5 font-semibold text-sm">
            Ganancia Neta (Net Income) — luego de intereses, impuestos y extraordinarios
          </div>
        </div>
      </div>

      <AlertBox type="key-concept" title="La cascada de rentabilidad">
        Cada línea del estado de resultados resta un tipo de gasto diferente. Cuanto más abajo llegás,
        más comprensiva es la ganancia (y más difícil de sostener artificialmente).
      </AlertBox>

      <ExampleBox
        company="TechCo S.A. (ficticia)"
        data={[
          { label: 'Ingresos totales', value: '$120M' },
          { label: '(-) Costo de ventas (COGS)', value: '$45M' },
          { label: '= Ganancia Bruta', value: '$75M' },
          { label: 'Margen Bruto', value: '62.5%', highlight: true },
          { label: '(-) Gastos operativos', value: '$35M' },
          { label: '= EBIT (Resultado Operativo)', value: '$40M' },
          { label: 'Margen Operativo', value: '33.3%', highlight: true },
          { label: '(+) Depreciacion y amortizacion', value: '$10M' },
          { label: '= EBITDA', value: '$50M' },
          { label: 'Margen EBITDA', value: '41.7%', highlight: true },
          { label: '(-) Intereses', value: '$4M' },
          { label: '(-) Impuestos (30%)', value: '$10.8M' },
          { label: '= Ganancia Neta', value: '$25.2M' },
          { label: 'Margen Neto', value: '21%', highlight: true },
        ]}
      >
        <p>
          TechCo retiene <strong>$0.625 de ganancia bruta</strong> por cada dolar vendido antes de
          gastos operativos. Una vez descontados todos los gastos, intereses e impuestos, la ganancia
          neta es <strong>$25.2M</strong>, un margen del 21%. Compara estos márgenes con los de
          competidores del mismo sector para ver si el negocio es más o menos eficiente.
        </p>
      </ExampleBox>

      <InlineCalculator
        title="Calculadora de Margen Bruto"
        inputs={[
          { key: 'revenue', label: 'Ingresos totales ($M)', placeholder: '120' },
          { key: 'cogs', label: 'Costo de ventas ($M)', placeholder: '45' },
        ]}
        calculate={(v) => v.revenue > 0 ? ((v.revenue - v.cogs) / v.revenue) * 100 : null}
        resultLabel="Margen Bruto"
        resultUnit="%"
        interpretation={(r) =>
          r > 40
            ? 'Margen alto: el negocio retiene más de $40 por cada $100 vendidos antes de gastos operativos.'
            : r > 20
            ? 'Margen moderado: varía mucho por sector.'
            : 'Margen bajo: queda poco para cubrir gastos operativos y generar ganancia.'
        }
      />

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Qué es el EBITDA y para qué sirve</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="Earnings Before Interest, Taxes, Depreciation and Amortization. Ganancias antes de intereses, impuestos, depreciacion y amortizacion. Aproximacion al flujo de caja operativo bruto.">
          EBITDA
        </Tooltip>{' '}
        es una de las métricas más citadas en finanzas corporativas. Se obtiene sumando de vuelta
        la depreciacion y amortizacion al EBIT, porque esos son gastos contables que no implican
        salida real de efectivo.
      </p>

      <AlertBox type="tip" title="EBITDA: útil pero no es flujo de caja">
        El EBITDA <strong>no es</strong> el flujo de caja real de la empresa. Ignora cambios en capital
        de trabajo, inversiones en activos fijos (capex) y el costo real de la deuda. Sin embargo,
        es una excelente aproximación para comparar la eficiencia operativa entre empresas con
        diferentes estructuras de capital, tasas impositivas o políticas de depreciación. Lo vas a
        ver en múltiplos de valoración como EV/EBITDA.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Los márgenes que más importan</h2>
      <p className="text-gray-700 mb-4">
        Los números absolutos de una empresa dicen poco sin contexto. Lo que importa son los{' '}
        <Tooltip text="Porcentaje que representa cada linea de ganancia respecto a los ingresos totales. Permiten comparar empresas de distinto tamaño y entre sectores.">
          márgenes
        </Tooltip>
        : qué porcentaje de cada peso vendido llega a cada nivel de ganancia. Los tres márgenes
        más usados son:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
          <h3 className="font-bold text-indigo-900 mb-1 text-sm">Margen Bruto</h3>
          <p className="text-xs text-indigo-700 mb-2">(Ingresos - COGS) / Ingresos</p>
          <p className="text-sm text-indigo-800">
            Mide la eficiencia del núcleo productivo. Un margen bruto alto indica que el producto
            tiene poder de precio o que la producción es muy eficiente.
          </p>
        </div>
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
          <h3 className="font-bold text-indigo-900 mb-1 text-sm">Margen Operativo (EBIT)</h3>
          <p className="text-xs text-indigo-700 mb-2">EBIT / Ingresos</p>
          <p className="text-sm text-indigo-800">
            Incluye todos los gastos operativos. Muestra qué tan bien gestiona la empresa sus
            costos de estructura (ventas, administración, I+D).
          </p>
        </div>
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
          <h3 className="font-bold text-indigo-900 mb-1 text-sm">Margen Neto</h3>
          <p className="text-xs text-indigo-700 mb-2">Ganancia Neta / Ingresos</p>
          <p className="text-sm text-indigo-800">
            La ganancia final después de todo. Muy útil para ver rentabilidad total, pero
            es el más fácil de distorsionar contablemente.
          </p>
        </div>
      </div>

      <AlertBox type="warning" title="Cuidado con el bottom line: la ganancia neta se puede manipular">
        La ganancia neta (bottom line) es la más fácil de manipular contablemente. Empresas agresivas
        pueden inflarla via reconocimiento de ingresos adelantado o capitalización de gastos que
        deberían imputarse al período. Por eso siempre revisás también el flujo de caja: si la ganancia
        neta crece pero el flujo operativo no acompaña, es una señal de alerta roja.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Cómo leer una empresa en 3 márgenes</h2>
      <p className="text-gray-700 mb-4">
        Antes de entrar en el detalle línea por línea, una lectura rápida de los tres márgenes
        te da una visión clara de la salud del negocio:
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold">Margen Bruto</th>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold">Margen Operativo</th>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold">Qué sugiere</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-4 py-2 text-green-700 font-medium">Alto (&gt;40%)</td>
              <td className="px-4 py-2 text-green-700 font-medium">Alto (&gt;20%)</td>
              <td className="px-4 py-2 text-gray-600">Negocio de alta calidad, poder de precio, buen control de costos</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 text-green-700 font-medium">Alto (&gt;40%)</td>
              <td className="px-4 py-2 text-yellow-700 font-medium">Bajo (&lt;10%)</td>
              <td className="px-4 py-2 text-gray-600">Estructura de costos inflada: gastos operativos o de I+D muy altos</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-red-700 font-medium">Bajo (&lt;20%)</td>
              <td className="px-4 py-2 text-red-700 font-medium">Bajo (&lt;5%)</td>
              <td className="px-4 py-2 text-gray-600">Negocio de bajo margen (retail, commodities): volumen crítico, sensible a costos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AlertBox type="info" title="Los márgenes varían mucho por sector">
        No compares márgenes entre industrias diferentes. Un supermercado con 2% de margen neto puede
        ser excelente; una empresa de software con 10% puede ser mediocre. Siempre compará contra
        el promedio histórico de la empresa y contra sus competidores directos.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={3} />
    </LessonLayout>
  )
}
