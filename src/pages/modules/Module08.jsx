import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ReferenceTable from '../../components/course/ReferenceTable.jsx'
import InlineCalculator from '../../components/course/InlineCalculator.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 8)

const deudaLiqRef = [
  { metric: 'Deuda/Patrimonio (D/E)', good: '< 0.5x', neutral: '0.5–1.5x', bad: '> 2x', notes: 'Varía por sector. Utilities pueden tener D/E de 2-3x de forma sostenible. Tech prefiere 0x.' },
  { metric: 'Deuda Neta/EBITDA', good: '< 2x', neutral: '2–3.5x', bad: '> 4x', notes: 'Mide años de EBITDA para repagar deuda. Por encima de 4x empieza a ser zona de peligro.' },
  { metric: 'Cobertura de intereses (EBIT/intereses)', good: '> 5x', neutral: '3–5x', bad: '< 2x', notes: 'Cuántas veces la ganancia operativa cubre los intereses. Menos de 1.5x es zona de default.' },
  { metric: 'Razón Corriente', good: '> 2x', neutral: '1–2x', bad: '< 1x', notes: 'Liquidez de corto plazo. Menos de 1x puede ser normal en retailers (pasivos corrientes = inventario girado rápido).' },
  { metric: 'Prueba Ácida', good: '> 1x', neutral: '0.7–1x', bad: '< 0.5x', notes: 'Más conservadora: excluye inventario. Crucial para negocios con inventario de lenta rotación.' },
]

export default function Module08() {
  return (
    <LessonLayout
      moduleId={8}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">¿Por qué la deuda y la liquidez son tan importantes?</h2>
      <p className="text-gray-700 mb-4">
        Una empresa muy rentable puede quebrar si no tiene efectivo para pagar sus cuentas el mes
        que viene. Y una empresa con buenas ganancias puede destruirse si acumula demasiada deuda.
        Los{' '}
        <Tooltip text="Ratios que miden la capacidad de una empresa para cumplir con sus obligaciones financieras, tanto de corto plazo (liquidez) como de largo plazo (solvencia).">
          ratios de deuda y liquidez
        </Tooltip>{' '}
        son la primera línea de defensa para detectar estas vulnerabilidades.
      </p>
      <p className="text-gray-700 mb-6">
        En este módulo aprendés a evaluar si una empresa puede pagar sus deudas de corto y largo plazo,
        y cuánto margen tiene antes de entrar en problemas financieros.
      </p>

      <AlertBox type="key-concept" title="Liquidez vs. Solvencia: dos conceptos distintos">
        <strong>Liquidez:</strong> ¿puede pagar sus cuentas del mes? (corto plazo, 0-12 meses)
        <br />
        <strong>Solvencia:</strong> ¿puede sobrevivir en el largo plazo con su nivel de deuda? (años)
        <br /><br />
        Una empresa puede ser solvente a largo plazo pero ilíquida hoy (tiene activos pero no caja).
        Y puede ser muy líquida hoy pero insolvente estructuralmente (mucha deuda que no puede pagar nunca).
        Hay que analizar ambas dimensiones.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Ratios de Endeudamiento</h2>

      <h3 className="text-lg font-semibold text-gray-800 mb-3">1. Deuda / Patrimonio (D/E)</h3>
      <p className="text-gray-700 mb-3">
        Mide cuánta deuda tiene la empresa en relación a su capital propio:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">D/E = Deuda Total / Patrimonio Neto</div>
      </div>
      <p className="text-gray-700 mb-6">
        D/E de 0.3x: por cada $1 de capital propio tiene $0.30 de deuda (conservador).
        D/E de 2x: el doble de deuda que de capital (apalancamiento alto, más riesgo).
        El umbral de peligro varía por sector: industrias capital-intensivas como utilities o
        telecomunicaciones operan con D/E más alto de forma estructural.
      </p>

      <h3 className="text-lg font-semibold text-gray-800 mb-3">2. Deuda Neta / EBITDA</h3>
      <p className="text-gray-700 mb-3">
        La métrica favorita de bancos y analistas crediticios. Muestra cuántos años de generación
        de EBITDA hacen falta para repagar la deuda neta:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">Deuda Neta = Deuda Total − Efectivo y equivalentes</div>
        <div className="text-gray-600 mt-1">Deuda Neta / EBITDA = Deuda Neta / EBITDA anual</div>
      </div>

      <InlineCalculator
        title="Calculadora Deuda Neta / EBITDA"
        inputs={[
          { key: 'deuda', label: 'Deuda Total', unit: '$', placeholder: 'ej: 500000' },
          { key: 'caja', label: 'Efectivo y equivalentes', unit: '$', placeholder: 'ej: 100000' },
          { key: 'ebitda', label: 'EBITDA anual', unit: '$', placeholder: 'ej: 200000' },
        ]}
        calculate={({ deuda, caja, ebitda }) => (deuda - caja) / ebitda}
        resultLabel="Deuda Neta / EBITDA"
        resultUnit="x"
        formatResult={(r) => (r < 0 ? 'Deuda Neta Negativa (caja > deuda)' : r.toFixed(2) + 'x')}
        interpretation={(r) => {
          if (r < 0) return 'La empresa tiene más caja que deuda. Posición de caja neta: muy sólida.'
          if (r < 1.5) return `Apalancamiento muy bajo (${r.toFixed(2)}x). La empresa podría pagar toda su deuda neta con menos de 1.5 años de EBITDA.`
          if (r < 3) return `Apalancamiento moderado (${r.toFixed(2)}x). Saludable para la mayoría de sectores.`
          if (r < 4.5) return `Apalancamiento alto (${r.toFixed(2)}x). Monitorear de cerca. Normal en utilities o post-adquisición, preocupante en otros.`
          return `Apalancamiento peligroso (${r.toFixed(2)}x). Por encima de 4-5x el riesgo de reestructuración o default aumenta significativamente.`
        }}
      />

      <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">3. Cobertura de Intereses</h3>
      <p className="text-gray-700 mb-3">
        Mide cuántas veces la ganancia operativa (EBIT) puede cubrir el pago de intereses:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">Cobertura de Intereses = EBIT / Gastos por Intereses</div>
      </div>
      <p className="text-gray-700 mb-6">
        Cobertura de 10x: el EBIT es 10 veces los intereses, muy cómodo.
        Cobertura de 1.5x: la empresa apenas cubre sus intereses; cualquier caída en ventas
        puede llevarla a no poder pagarlos. Menos de 1x es default técnico inminente.
      </p>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Ratios de Liquidez de Corto Plazo</h2>

      <h3 className="text-lg font-semibold text-gray-800 mb-3">4. Razón Corriente (Current Ratio)</h3>
      <p className="text-gray-700 mb-3">
        Compara los activos corrientes (que se convierten en caja en menos de un año) con los pasivos
        corrientes (deudas que vencen en menos de un año):
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">Razón Corriente = Activos Corrientes / Pasivos Corrientes</div>
      </div>
      <p className="text-gray-700 mb-6">
        Si es mayor a 1, la empresa tiene más activos líquidos que deudas de corto plazo. Si es
        menor a 1, en teoría no puede cubrir sus deudas corrientes con lo que tiene. Pero cuidado:
        el inventario puede no ser tan líquido como parece.
      </p>

      <h3 className="text-lg font-semibold text-gray-800 mb-3">5. Prueba Ácida (Quick Ratio)</h3>
      <p className="text-gray-700 mb-3">
        Versión más conservadora de la razón corriente: excluye el inventario (que puede tardar
        en venderse) de los activos corrientes:
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-4 font-mono text-sm">
        <div className="text-gray-600">Prueba Ácida = (Activos Corrientes − Inventario) / Pasivos Corrientes</div>
      </div>

      <AlertBox type="warning" title="El inventario como activo ilusorio">
        Si una empresa tiene razón corriente de 2x gracias a un inventario enorme, puede ser
        engañoso. Si el inventario no se vende (moda pasada de moda, tecnología obsoleta,
        producto sin demanda), ese "activo" se convierte en un pasivo disfrazado.
        La prueba ácida elimina esta trampa.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Deuda Bruta vs. Deuda Neta</h2>
      <p className="text-gray-700 mb-4">
        La{' '}
        <Tooltip text="Deuda Total − Efectivo. Si una empresa tiene $1.000M de deuda pero $800M de caja, su deuda neta es solo $200M. La caja disponible es un escudo contra la deuda.">
          deuda neta
        </Tooltip>{' '}
        es más relevante que la deuda bruta. Una empresa puede tener mucha deuda pero también mucha caja,
        lo que la hace mucho menos vulnerable. Apple, por ejemplo, históricamente tiene deuda alta
        pero también decenas de miles de millones en efectivo: su deuda neta es mucho menor.
      </p>

      <ExampleBox
        company="Constructora Atlas — Análisis de salud financiera"
        data={[
          { label: 'Activos Corrientes', value: '$800M' },
          { label: '  Del cual: Caja', value: '$150M' },
          { label: '  Del cual: Cuentas por cobrar', value: '$300M' },
          { label: '  Del cual: Inventario (materiales)', value: '$350M' },
          { label: 'Pasivos Corrientes', value: '$500M' },
          { label: 'Deuda Total (largo plazo)', value: '$1.200M' },
          { label: 'EBIT anual', value: '$180M' },
          { label: 'Intereses anuales', value: '$90M' },
          { label: 'EBITDA anual', value: '$320M' },
          { label: '', value: '' },
          { label: 'Razón Corriente', value: '1.6x' },
          { label: 'Prueba Ácida', value: '0.9x', highlight: true },
          { label: 'Cobertura de intereses', value: '2.0x', highlight: true },
          { label: 'Deuda Neta/EBITDA', value: '3.3x', highlight: true },
        ]}
      >
        <p>
          Constructora Atlas parece razonablemente líquida con razón corriente de 1.6x. Pero la prueba
          ácida cae a 0.9x: el inventario de materiales representa gran parte de sus activos corrientes.
          La cobertura de intereses de 2x es ajustada: si las ventas caen un 30%, no podría pagar
          intereses. Y el apalancamiento de 3.3x EBITDA es alto para el sector. Señales de alerta
          que requieren monitoreo cercano.
        </p>
      </ExampleBox>

      <ReferenceTable items={deudaLiqRef} />

      <AlertBox type="tip" title="Los ratios de liquidez cambian rápido">
        A diferencia de la rentabilidad (que es estructural), la liquidez puede deteriorarse
        en trimestres si la empresa pierde contratos, los clientes no pagan, o el crédito
        bancario se retira. Revisar estos ratios en cada reporte trimestral, no solo anualmente.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={8} />
    </LessonLayout>
  )
}
