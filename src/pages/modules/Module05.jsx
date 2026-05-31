import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import InlineCalculator from '../../components/course/InlineCalculator.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 5)

export default function Module05() {
  return (
    <LessonLayout
      moduleId={5}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">¿Qué es el Estado de Flujo de Efectivo?</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="Estado financiero que muestra todos los movimientos de efectivo durante un período: cuánto dinero entró, cuánto salió y de dónde vino y a dónde fue. Es el más difícil de manipular contablemente.">
          estado de flujo de efectivo
        </Tooltip>{' '}
        responde una pregunta simple pero poderosa: <strong>¿dónde está el dinero?</strong> Mientras
        el estado de resultados puede mostrar ganancias que no se cobraron, el flujo de caja registra
        solo movimientos reales de efectivo.
      </p>
      <p className="text-gray-700 mb-6">
        La{' '}
        <Tooltip text="Sistema contable donde los ingresos y gastos se registran cuando se devengan (cuando se ganan o incurren), no cuando el efectivo cambia de manos. Permite que una empresa muestre ganancia sin haber cobrado nada.">
          contabilidad de devengado
        </Tooltip>{' '}
        permite reconocer ingresos antes de cobrarlos. El flujo de caja elimina esa ambigüedad: o el
        efectivo entró o no entró.
      </p>

      <AlertBox type="key-concept" title="La regla de oro">
        Una empresa puede mostrar millones de ganancia contable y estar al borde de la quiebra. El
        flujo de caja no miente: o el efectivo está o no está.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Las Tres Secciones del Flujo de Caja</h2>
      <p className="text-gray-700 mb-5">
        El estado de flujo de efectivo se divide en tres secciones que explican el origen y destino
        de todo el efectivo de la empresa:
      </p>

      <div className="space-y-4 mb-6">
        <div className="border border-green-200 rounded-xl overflow-hidden">
          <div className="bg-green-600 px-4 py-3 flex items-center gap-3">
            <span className="text-white text-lg font-bold">1.</span>
            <div>
              <span className="text-white font-bold block">Flujo de Caja Operativo (CFO)</span>
              <span className="text-green-100 text-sm">Efectivo generado por el negocio core</span>
            </div>
          </div>
          <div className="px-4 py-4 text-sm text-gray-700">
            <p className="mb-2">
              Es el corazón del análisis. Muestra cuánto efectivo genera la empresa simplemente por
              operar: cobrar clientes, pagar proveedores, empleados y gastos operativos.
            </p>
            <ul className="space-y-1 list-disc list-inside text-gray-600">
              <li>Ganancia neta ajustada por partidas no monetarias (depreciación, amortización)</li>
              <li>Cambios en el capital de trabajo (cuentas por cobrar, inventario, proveedores)</li>
              <li>Debe ser <strong>positivo y creciente</strong> en empresas maduras saludables</li>
            </ul>
          </div>
        </div>

        <div className="border border-blue-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-4 py-3 flex items-center gap-3">
            <span className="text-white text-lg font-bold">2.</span>
            <div>
              <span className="text-white font-bold block">Flujo de Caja de Inversión (CFI)</span>
              <span className="text-blue-100 text-sm">Compras y ventas de activos</span>
            </div>
          </div>
          <div className="px-4 py-4 text-sm text-gray-700">
            <p className="mb-2">
              Refleja las decisiones de inversión a largo plazo. Incluye el{' '}
              <Tooltip text="Capital Expenditure: gastos de capital en activos fijos como maquinaria, equipos, tecnología o propiedades. Necesario para mantener y expandir la capacidad productiva.">
                CAPEX
              </Tooltip>
              , adquisiciones de empresas y ventas de activos.
            </p>
            <ul className="space-y-1 list-disc list-inside text-gray-600">
              <li>Compra de equipos, propiedades y tecnología (salida de caja)</li>
              <li>Adquisiciones de otras empresas (salida de caja)</li>
              <li>Ventas de activos o desinversiones (entrada de caja)</li>
              <li>Suele ser <strong>negativo</strong> en empresas en crecimiento</li>
            </ul>
          </div>
        </div>

        <div className="border border-purple-200 rounded-xl overflow-hidden">
          <div className="bg-purple-600 px-4 py-3 flex items-center gap-3">
            <span className="text-white text-lg font-bold">3.</span>
            <div>
              <span className="text-white font-bold block">Flujo de Caja de Financiamiento (CFF)</span>
              <span className="text-purple-100 text-sm">Deuda, dividendos y recompras</span>
            </div>
          </div>
          <div className="px-4 py-4 text-sm text-gray-700">
            <p className="mb-2">
              Muestra cómo la empresa se financia y cómo retribuye a sus inversores. Incluye
              todas las transacciones con acreedores y accionistas.
            </p>
            <ul className="space-y-1 list-disc list-inside text-gray-600">
              <li>Emisión o pago de deuda (entrada / salida de caja)</li>
              <li>Dividendos pagados a accionistas (salida de caja)</li>
              <li>Recompras de acciones propias (salida de caja)</li>
              <li>Emisión de nuevas acciones (entrada de caja)</li>
            </ul>
          </div>
        </div>
      </div>

      <ExampleBox
        company="TechCo S.A."
        data={[
          { label: 'Flujo operativo', value: '+$40M' },
          { label: 'CAPEX (inversión)', value: '-$15M' },
          { label: 'Free Cash Flow', value: '+$25M', highlight: true },
          { label: 'Flujo de inversión total', value: '-$20M' },
          { label: 'Flujo de financiamiento', value: '-$10M' },
          { label: 'Variación neta de caja', value: '+$10M' },
        ]}
      >
        <p>
          TechCo genera $40M de caja operativa e invierte $15M en CAPEX, dejando un Free Cash Flow
          de $25M. Las inversiones adicionales (adquisiciones, etc.) totalizan -$20M. Los -$10M de
          financiamiento incluyen dividendos y pago de deuda. El resultado: la empresa acumula $10M
          adicionales de caja en el año.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Free Cash Flow: la métrica estrella</h2>
      <p className="text-gray-700 mb-4">
        El{' '}
        <Tooltip text="FCF = Flujo de Caja Operativo - CAPEX. Es el efectivo real que genera la empresa después de mantener y expandir su capacidad productiva. Considerado el indicador más puro de la salud financiera.">
          Free Cash Flow (FCF)
        </Tooltip>{' '}
        se calcula de manera simple pero su implicancia es enorme:
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-6 text-center">
        <p className="text-lg font-mono font-bold text-gray-900">
          FCF = Flujo de Caja Operativo &minus; CAPEX
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Es lo que queda después de que la empresa invierte en mantenerse y crecer.
        </p>
      </div>

      <AlertBox type="tip" title="¿Por qué el FCF es favorito de los inversores?">
        El Free Cash Flow es el efectivo que queda después de mantener y expandir el negocio. Es lo
        que la empresa puede usar para pagar deuda, dividendos, recomprar acciones, o crecer. Es más
        difícil de inflar que la ganancia neta.
      </AlertBox>

      <InlineCalculator
        title="Calculadora: Free Cash Flow"
        inputs={[
          { key: 'operatingCF', label: 'Flujo de caja operativo ($M)', placeholder: '40' },
          { key: 'capex', label: 'CAPEX ($M)', placeholder: '15' },
        ]}
        calculate={(v) => v.operatingCF - v.capex}
        resultLabel="Free Cash Flow"
        resultUnit="$M"
        interpretation={(r) =>
          r > 0
            ? 'FCF positivo: la empresa genera efectivo real después de sus inversiones.'
            : 'FCF negativo: la empresa consume más caja de la que genera. Normal en etapa de crecimiento intenso, preocupante si es crónico.'
        }
      />

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Calidad de las ganancias: ganancia vs. caja</h2>
      <p className="text-gray-700 mb-4">
        Una de las herramientas más potentes del análisis fundamental es comparar la ganancia neta
        con el flujo de caja operativo. Si divergen significativamente, algo merece explicación.
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Situación</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Ganancia Neta</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">CFO</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Interpretación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-green-700">Ideal</td>
              <td className="px-4 py-3 text-gray-600">Alta</td>
              <td className="px-4 py-3 text-gray-600">Alta y similar</td>
              <td className="px-4 py-3 text-gray-600">Ganancias de alta calidad, bien respaldadas por caja</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-yellow-700">Atención</td>
              <td className="px-4 py-3 text-gray-600">Alta</td>
              <td className="px-4 py-3 text-gray-600">Mucho menor</td>
              <td className="px-4 py-3 text-gray-600">Investigar: reconocimiento agresivo de ingresos?</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-blue-700">Crecimiento</td>
              <td className="px-4 py-3 text-gray-600">Baja o negativa</td>
              <td className="px-4 py-3 text-gray-600">Negativa</td>
              <td className="px-4 py-3 text-gray-600">Normal si invierte agresivamente en expansión</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-red-700">Señal de alerta</td>
              <td className="px-4 py-3 text-gray-600">Alta y creciente</td>
              <td className="px-4 py-3 text-gray-600">Negativa o decreciente</td>
              <td className="px-4 py-3 text-gray-600">Posible manipulación contable o problemas estructurales</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AlertBox type="warning" title="Señal de alerta: ganancia alta, flujo operativo bajo">
        Si una empresa reporta alta ganancia neta pero su flujo de caja operativo es significativamente
        menor (o negativo), investigá en profundidad. Puede indicar: reconocimiento agresivo de ingresos
        antes de cobrarlos, acumulación de cuentas por cobrar que no se cobran, o gastos diferidos
        que inflan artificialmente la ganancia contable. El flujo de caja operativo bajo es una
        bandera roja seria sobre la calidad de las ganancias reportadas.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={5} />
    </LessonLayout>
  )
}
