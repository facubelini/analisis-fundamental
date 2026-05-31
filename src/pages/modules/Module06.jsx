import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import ReferenceTable from '../../components/course/ReferenceTable.jsx'
import InlineCalculator from '../../components/course/InlineCalculator.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 6)

export default function Module06() {
  return (
    <LessonLayout
      moduleId={6}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">¿Qué son los ratios de valoración?</h2>
      <p className="text-gray-700 mb-4">
        Los{' '}
        <Tooltip text="Múltiplos de mercado que relacionan el precio de la acción (o el valor de la empresa) con alguna métrica financiera (ganancias, ventas, patrimonio contable). Permiten comparar rápidamente si una acción está cara o barata.">
          ratios de valoración
        </Tooltip>{' '}
        son la respuesta rápida a la pregunta del inversor:{' '}
        <em>¿cuánto me está cobrando el mercado por esta empresa en relación a lo que produce?</em>{' '}
        No determinan solos si una acción es buena o mala, pero son el punto de partida esencial
        para la comparación.
      </p>

      <AlertBox type="info">
        Los ratios de valoración te dicen si el mercado paga mucho o poco por una empresa respecto
        a sus ganancias, activos o flujos. Pero siempre hay que comparar con la industria y el
        crecimiento esperado.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">P/E — Price to Earnings</h2>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm">
        <p className="text-gray-600">P/E = Precio de la acción / EPS (Ganancia por acción)</p>
      </div>
      <p className="text-gray-700 mb-3">
        <strong>¿Qué pregunta responde?</strong> &quot;¿Cuántos dólares pago por cada dólar de ganancia
        anual?&quot; Un P/E de 20x significa que el mercado paga $20 por cada $1 de ganancia.
      </p>
      <p className="text-gray-700 mb-3">
        El{' '}
        <Tooltip text="Price to Earnings. El ratio de valoración más usado del mundo. Relaciona el precio de la acción con la ganancia por acción (EPS). Indica cuántas veces las ganancias se está pagando por la empresa.">
          P/E
        </Tooltip>{' '}
        es el ratio más usado del mercado. El S&P500 históricamente ronda los 15&ndash;17x, pero varía
        enormemente por sector: utilities a 12x, tecnología de alto crecimiento a 40x o más.
      </p>
      <p className="text-gray-700 mb-4">
        <strong>Limitaciones:</strong> Sin sentido si la empresa pierde dinero (EPS negativo). Las
        ganancias son manipulables contablemente. No considera el crecimiento futuro: un P/E de 30x
        puede ser barato si la empresa crece al 50% anual.
      </p>

      <h3 className="text-lg font-bold text-gray-900 mt-6 mb-3">P/B — Price to Book</h3>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm">
        <p className="text-gray-600">P/B = Precio de la acción / Valor en libros por acción</p>
        <p className="text-gray-500 text-xs mt-1">Valor en libros por acción = Patrimonio Neto / Acciones en circulación</p>
      </div>
      <p className="text-gray-700 mb-3">
        <strong>¿Qué pregunta responde?</strong> &quot;¿Cuánto paga el mercado por los activos netos
        de la empresa?&quot; Un{' '}
        <Tooltip text="Price to Book. Compara el precio de mercado con el valor contable del patrimonio neto. Muy usado en bancos, industriales y empresas intensivas en activos físicos.">
          P/B
        </Tooltip>{' '}
        &lt; 1 significa que el mercado valora la empresa por debajo de su patrimonio contable.
      </p>
      <p className="text-gray-700 mb-4">
        <strong>Limitaciones:</strong> Muy útil para bancos e industriales; poco relevante para
        empresas de tecnología o marcas donde los activos son principalmente intangibles (que no
        aparecen en el balance). P/B &lt; 1 puede ser oportunidad o trampa &mdash; siempre investigar el porqué.
      </p>

      <h3 className="text-lg font-bold text-gray-900 mt-6 mb-3">P/S — Price to Sales</h3>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm">
        <p className="text-gray-600">P/S = Capitalización de mercado / Ventas anuales</p>
      </div>
      <p className="text-gray-700 mb-3">
        <strong>¿Qué pregunta responde?</strong> &quot;¿Cuánto paga el mercado por cada dólar de
        ingresos?&quot; Útil para startups y empresas en crecimiento que aún no tienen ganancias.
      </p>
      <p className="text-gray-700 mb-4">
        <strong>Limitaciones:</strong> Las ventas son más difíciles de manipular que las ganancias,
        pero el{' '}
        <Tooltip text="Price to Sales. Relaciona la capitalización bursátil con los ingresos anuales. Útil cuando la empresa no tiene ganancias aún pero genera ingresos crecientes. Ignora la rentabilidad.">
          P/S
        </Tooltip>{' '}
        ignora completamente la rentabilidad. Una empresa con P/S de 2x puede ser cara con márgenes
        del 1% o barata con márgenes del 30%.
      </p>

      <h3 className="text-lg font-bold text-gray-900 mt-6 mb-3">EV/EBITDA — El mejor ratio comparativo</h3>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm">
        <p className="text-gray-600">EV = Capitalización de mercado + Deuda total &minus; Efectivo</p>
        <p className="text-gray-600 mt-1">EV/EBITDA = Enterprise Value / EBITDA</p>
      </div>
      <p className="text-gray-700 mb-3">
        <strong>¿Qué pregunta responde?</strong> &quot;¿Cuánto vale la empresa completa (incluyendo
        deuda) en relación a su capacidad operativa de generar ganancias?&quot; El{' '}
        <Tooltip text="Enterprise Value to EBITDA. El EV incluye la deuda, eliminando distorsiones por apalancamiento. El EBITDA elimina diferencias de depreciación e impuestos. Ideal para comparar empresas de distintos países y estructuras de capital.">
          EV/EBITDA
        </Tooltip>{' '}
        es preferido para comparar empresas con diferente nivel de deuda o estructura fiscal.
      </p>
      <p className="text-gray-700 mb-4">
        <strong>Limitaciones:</strong> El EBITDA ignora el CAPEX (las inversiones reales necesarias
        para mantener el negocio). Para empresas muy intensivas en capital, EV/EBIT o EV/FCF pueden
        ser más representativos.
      </p>

      <h3 className="text-lg font-bold text-gray-900 mt-6 mb-3">PEG — P/E ajustado por crecimiento</h3>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm">
        <p className="text-gray-600">PEG = P/E / Tasa de crecimiento anual esperada de EPS (%)</p>
      </div>
      <p className="text-gray-700 mb-3">
        <strong>¿Qué pregunta responde?</strong> &quot;¿El P/E está justificado por el crecimiento
        esperado?&quot; El{' '}
        <Tooltip text="Price Earnings Growth. Divide el P/E por la tasa de crecimiento esperada de las ganancias. Un PEG de 1 se considera 'justo'. Popularizado por Peter Lynch en 'One Up on Wall Street'.">
          PEG
        </Tooltip>{' '}
        de 1 se considera un precio justo. PEG &lt; 1 sugiere infravaloración; PEG &gt; 2 sugiere
        que el crecimiento no justifica el precio.
      </p>
      <p className="text-gray-700 mb-6">
        <strong>Limitaciones:</strong> Depende de estimaciones de crecimiento futuro que pueden ser
        incorrectas. Las proyecciones de analistas son a menudo optimistas. Funciona mejor con
        estimaciones conservadoras y propias.
      </p>

      <ExampleBox
        company="TechCo S.A."
        data={[
          { label: 'Precio por acción', value: '$45' },
          { label: 'Acciones en circulación', value: '10M' },
          { label: 'Market Cap', value: '$450M' },
          { label: 'EPS', value: '$2.52' },
          { label: 'P/E', value: '17.9x', highlight: true },
          { label: 'Valor en libros por acción', value: '$11' },
          { label: 'P/B', value: '4.1x' },
          { label: 'Ingresos por acción', value: '$12' },
          { label: 'P/S', value: '3.75x' },
          { label: 'EV = $450M + $70M deuda - $25M caja', value: '$495M' },
          { label: 'EV/EBITDA', value: '9.9x' },
          { label: 'PEG (crecimiento esperado 15%)', value: '1.19x', highlight: true },
        ]}
      >
        <p>
          TechCo cotiza a $45 con un P/E de 17.9x, levemente por encima del promedio histórico del
          mercado. Su EV/EBITDA de 9.9x es moderado. El PEG de 1.19x (con crecimiento esperado del
          15% anual) sugiere una valoración razonablemente justa: el mercado paga un precio
          consistente con el crecimiento proyectado.
        </p>
      </ExampleBox>

      <InlineCalculator
        title="Calculadora: Ratio P/E"
        inputs={[
          { key: 'price', label: 'Precio de la acción ($)', placeholder: '45' },
          { key: 'eps', label: 'EPS - Ganancia por acción ($)', placeholder: '2.52' },
        ]}
        calculate={(v) => v.eps > 0 ? v.price / v.eps : null}
        resultLabel="P/E Ratio"
        resultUnit="x"
        interpretation={(r) =>
          r < 15
            ? 'Potencialmente barato (o bajo crecimiento). Investigar por qué.'
            : r < 25
            ? 'Valuación razonable para crecimiento moderado.'
            : 'Valuación elevada. Requiere crecimiento sostenido para justificarse.'
        }
      />

      <ReferenceTable
        items={[
          { metric: 'P/E', good: '< 15x', neutral: '15–25x', bad: '> 25x', notes: 'Ajustar por crecimiento con PEG' },
          { metric: 'P/B', good: '< 1x (cuidado!)', neutral: '1–3x', bad: '> 4x', notes: 'Bancos y financieras son diferentes' },
          { metric: 'EV/EBITDA', good: '< 8x', neutral: '8–15x', bad: '> 15x', notes: 'Ideal para comparar con deuda' },
          { metric: 'PEG', good: '< 1', neutral: '1–2', bad: '> 2', notes: 'P/E ajustado por crecimiento esperado' },
        ]}
      />

      <AlertBox type="warning">
        Ningún ratio funciona en aislamiento. Una acción con P/E 8x puede ser una trampa (value trap)
        y una con P/E 50x puede ser una ganga si crece muy rápido. Siempre contextualizá.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={6} />
    </LessonLayout>
  )
}
