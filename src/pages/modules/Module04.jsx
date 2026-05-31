import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 4)

export default function Module04() {
  return (
    <LessonLayout
      moduleId={4}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">¿Qué es el Balance General?</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="También llamado Balance Sheet o Estado de Situación Financiera. Muestra la posición financiera de una empresa en un momento específico (una fecha puntual), a diferencia del estado de resultados que cubre un período.">
          balance general
        </Tooltip>{' '}
        es una fotografía financiera de la empresa en un momento determinado. Mientras el estado de
        resultados te dice qué pasó durante el año, el balance te dice cómo está la empresa al último
        día del período (31 de diciembre, 31 de marzo, etc.).
      </p>
      <p className="text-gray-700 mb-6">
        Su estructura refleja siempre la ecuación contable fundamental:{' '}
        <strong>Activos = Pasivos + Patrimonio Neto</strong>.
      </p>

      <AlertBox type="key-concept" title="El balance como fotografía vs. el estado de resultados como película">
        El estado de resultados es una <strong>película</strong>: te cuenta la historia del año completo
        (ingresos, costos, ganancias). El balance es una <strong>foto</strong>: te muestra exactamente
        cómo quedó todo al final de ese período. Ambos se complementan.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Lado Izquierdo: los Activos</h2>
      <p className="text-gray-700 mb-4">
        Los activos se ordenan de mayor a menor liquidez (de lo más líquido a lo menos líquido):
      </p>

      <div className="space-y-3 mb-6">
        <div className="border border-green-200 rounded-xl overflow-hidden">
          <div className="bg-green-600 px-4 py-2">
            <span className="text-white font-semibold text-sm">ACTIVOS CORRIENTES (corto plazo)</span>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Efectivo y equivalentes</span>
              <span className="text-gray-500">Más líquido</span>
            </div>
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Inversiones de corto plazo</span>
              <span className="text-gray-500">Muy líquido</span>
            </div>
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Cuentas por cobrar</span>
              <span className="text-gray-500">Líquido (si pagan)</span>
            </div>
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Inventario</span>
              <span className="text-gray-500">Medianamente líquido</span>
            </div>
          </div>
        </div>

        <div className="border border-blue-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-4 py-2">
            <span className="text-white font-semibold text-sm">ACTIVOS NO CORRIENTES (largo plazo)</span>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Propiedades, planta y equipos (PP&amp;E)</span>
              <span className="text-gray-500">Poco líquido</span>
            </div>
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Intangibles (marcas, patentes)</span>
              <span className="text-gray-500">Difícil de liquidar</span>
            </div>
            <div className="px-4 py-2 flex justify-between text-sm">
              <span className="text-gray-700">Goodwill</span>
              <span className="text-gray-500">No liquidable directamente</span>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Lado Derecho: Pasivos y Patrimonio</h2>
      <p className="text-gray-700 mb-4">
        El lado derecho muestra cómo se financian esos activos. También se ordenan de corto a largo plazo:
      </p>

      <div className="space-y-3 mb-6">
        <div className="border border-red-200 rounded-xl overflow-hidden">
          <div className="bg-red-600 px-4 py-2">
            <span className="text-white font-semibold text-sm">PASIVOS CORRIENTES (deudas &lt; 1 año)</span>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-2 text-sm text-gray-700">Cuentas por pagar (proveedores)</div>
            <div className="px-4 py-2 text-sm text-gray-700">Deuda de corto plazo</div>
            <div className="px-4 py-2 text-sm text-gray-700">Deuda corriente de largo plazo</div>
            <div className="px-4 py-2 text-sm text-gray-700">Salarios e impuestos devengados</div>
          </div>
        </div>

        <div className="border border-orange-200 rounded-xl overflow-hidden">
          <div className="bg-orange-600 px-4 py-2">
            <span className="text-white font-semibold text-sm">PASIVOS NO CORRIENTES (deudas &gt; 1 año)</span>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-2 text-sm text-gray-700">Deuda de largo plazo (bonos, préstamos)</div>
            <div className="px-4 py-2 text-sm text-gray-700">Pasivos por arrendamiento</div>
            <div className="px-4 py-2 text-sm text-gray-700">Pasivos por impuestos diferidos</div>
          </div>
        </div>

        <div className="border border-emerald-200 rounded-xl overflow-hidden">
          <div className="bg-emerald-600 px-4 py-2">
            <span className="text-white font-semibold text-sm">PATRIMONIO NETO (capital de los accionistas)</span>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="px-4 py-2 text-sm text-gray-700">Capital accionario (acciones emitidas)</div>
            <div className="px-4 py-2 text-sm text-gray-700">Ganancias retenidas (acumuladas)</div>
            <div className="px-4 py-2 text-sm text-gray-700">Acciones propias recompradas (negativo)</div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Deuda vs. Capital Propio: dos formas de financiarse</h2>
      <p className="text-gray-700 mb-4">
        Toda empresa necesita financiamiento. Puede conseguirlo de dos maneras:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h3 className="font-bold text-red-900 mb-2">Deuda (Pasivos)</h3>
          <ul className="text-sm text-red-800 space-y-1">
            <li>Hay que devolver el capital</li>
            <li>Paga intereses obligatorios</li>
            <li>Riesgo de impago (default)</li>
            <li>Ventaja fiscal (intereses deducibles)</li>
            <li>Más barato que el equity en tasas normales</li>
          </ul>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="font-bold text-green-900 mb-2">Capital propio (Equity)</h3>
          <ul className="text-sm text-green-800 space-y-1">
            <li>No hay devolución obligatoria</li>
            <li>No paga intereses fijos</li>
            <li>Sin riesgo de default por pagos</li>
            <li>Accionistas esperan retornos vía ganancias</li>
            <li>Más caro que deuda (mayor riesgo asumido)</li>
          </ul>
        </div>
      </div>

      <AlertBox type="info" title="El apalancamiento: arma de doble filo">
        La deuda amplifica tanto las ganancias como las pérdidas. Si la empresa gana más del costo
        de la deuda, el apalancamiento magnifica el retorno para los accionistas. Pero si las cosas
        van mal, la deuda puede llevar a la empresa a la quiebra. Por eso el nivel de endeudamiento
        es tan importante en el análisis fundamental.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Goodwill: el activo más polémico</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="Activo intangible que aparece cuando una empresa paga más que el valor en libros al adquirir otra. Representa el valor de marca, clientela, sinergias y otras ventajas competitivas difíciles de cuantificar.">
          goodwill
        </Tooltip>{' '}
        surge en adquisiciones. Si empresa A compra empresa B que vale $100M en libros por $150M,
        los $50M extra son goodwill. Refleja lo que se pagó de más por intangibles: marca, equipo,
        base de clientes, posición de mercado.
      </p>

      <AlertBox type="warning" title="Riesgo del goodwill elevado">
        El goodwill no genera flujo de caja por sí solo. Si la adquisición no rinde lo esperado,
        la empresa puede hacer un "impairment" (deterioro): reconoce que el goodwill vale menos
        y lo castiga contra la ganancia, provocando grandes pérdidas contables de un solo golpe.
        Vigilá siempre el ratio goodwill/activos totales.
      </AlertBox>

      <ExampleBox
        company="TechFirm Inc. — Balance simplificado"
        data={[
          { label: 'ACTIVOS CORRIENTES', value: '' },
          { label: '  Efectivo', value: '$500M' },
          { label: '  Cuentas por cobrar', value: '$200M' },
          { label: '  Inventario', value: '$150M' },
          { label: 'ACTIVOS NO CORRIENTES', value: '' },
          { label: '  PP&E (neto)', value: '$800M' },
          { label: '  Goodwill', value: '$300M' },
          { label: '  Intangibles', value: '$100M' },
          { label: 'TOTAL ACTIVOS', value: '$2.050M', highlight: true },
          { label: 'PASIVOS CORRIENTES', value: '$400M' },
          { label: 'PASIVOS NO CORRIENTES (deuda)', value: '$650M' },
          { label: 'TOTAL PASIVOS', value: '$1.050M', highlight: true },
          { label: 'PATRIMONIO NETO', value: '$1.000M', highlight: true },
          { label: 'Verificación: Pasivos + Patrimonio', value: '$2.050M ✓' },
        ]}
      >
        <p>
          TechFirm tiene activos por $2.050M, financiados con $1.050M de deuda y $1.000M de capital
          propio. El patrimonio neto ($1.000M) es la diferencia entre activos y pasivos. La ecuación
          contable se cumple perfectamente.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Las Ganancias Retenidas: el motor del crecimiento</h2>
      <p className="text-gray-700 mb-4">
        Dentro del patrimonio, las{' '}
        <Tooltip text="La acumulación histórica de ganancias netas que la empresa no distribuyó como dividendos. Se reinvierten en el negocio para financiar crecimiento o reducir deuda.">
          ganancias retenidas
        </Tooltip>{' '}
        son una de las partidas más reveladoras. Una empresa que lleva 20 años acumulando ganancias
        retenidas ha generado mucho valor a lo largo del tiempo. Una con ganancias retenidas negativas
        (déficit acumulado) ha destruido más capital del que acumuló.
      </p>

      <AlertBox type="tip" title="Cómo conectar el balance con el estado de resultados">
        La ganancia neta del año aumenta las ganancias retenidas. Los dividendos las reducen.
        Así el balance y el estado de resultados están conectados: las ganancias del período fluyen
        al balance, actualizando el patrimonio neto.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={4} />
    </LessonLayout>
  )
}
