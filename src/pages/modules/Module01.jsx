import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 1)

export default function Module01() {
  return (
    <LessonLayout
      moduleId={1}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">¿Qué es el Análisis Fundamental?</h2>
      <p className="text-gray-700 mb-4">
        El <strong>análisis fundamental</strong> es el enfoque de inversión que busca determinar cuánto vale realmente
        una empresa, estudiando su negocio, sus finanzas y el entorno donde opera. A diferencia del{' '}
        <Tooltip text="Método que predice precios futuros estudiando gráficos históricos de precio y volumen, sin analizar los fundamentos del negocio.">
          análisis técnico
        </Tooltip>
        , no le importa lo que hizo el precio ayer, sino lo que debería valer la empresa mañana.
      </p>
      <p className="text-gray-700 mb-6">
        La premisa central es simple: <em>el precio y el valor no siempre coinciden</em>. El mercado se equivoca,
        entra en pánico, se entusiasma en exceso. El inversor fundamental aprovecha esas diferencias.
      </p>

      <AlertBox type="key-concept" title="Concepto clave: Valor Intrínseco">
        El <strong>valor intrínseco</strong> es lo que vale una empresa según sus fundamentos reales (ganancias,
        activos, flujo de caja, perspectivas de crecimiento), independientemente de lo que diga el mercado hoy.
        Tu trabajo como analista es estimarlo.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Precio vs. Valor: la diferencia que te hace ganar</h2>
      <p className="text-gray-700 mb-4">
        Imaginá que sabés que un departamento en tu barrio vale $200.000. Si el dueño lo pone en venta a $150.000
        porque necesita dinero urgente, lo comprás sin dudarlo. Lo mismo aplica a las acciones.
      </p>
      <p className="text-gray-700 mb-4">
        Benjamin Graham, el padre del análisis fundamental, describió al mercado como{' '}
        <Tooltip text="Personaje ficticio creado por Graham que cada día te ofrece comprar o vender acciones a diferentes precios, a veces razonables, a veces absurdos. Tu trabajo es aprovecharlo, no seguirlo.">
          Mr. Market
        </Tooltip>
        : un socio maníaco-depresivo que algunos días quiere venderte su parte baratísima (pánico) y otros
        días exige un precio absurdo (euforia). Vos decidís cuándo conviene hacer negocios con él.
      </p>

      <ExampleBox
        company="Empresa Ficticia S.A."
        data={[
          { label: 'Valor intrínseco estimado', value: '$100 por acción', highlight: true },
          { label: 'Precio de mercado hoy (pánico)', value: '$65 por acción' },
          { label: 'Margen de seguridad', value: '35%', highlight: true },
          { label: 'Precio de mercado (euforia)', value: '$140 por acción' },
        ]}
      >
        <p>
          Si el valor intrínseco es $100 y el precio cae a $65, tenés un{' '}
          <strong>margen de seguridad del 35%</strong>. Comprás con descuento: incluso si tu estimación
          está un poco errada, la diferencia te protege. Si el precio sube a $140, el mercado está pagando
          de más y conviene vender o esperar.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Análisis Fundamental vs. Análisis Técnico</h2>
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700 font-semibold">Dimensión</th>
              <th className="px-4 py-2 text-left text-blue-700 font-semibold">Fundamental</th>
              <th className="px-4 py-2 text-left text-gray-500 font-semibold">Técnico</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-4 py-2 text-gray-600">¿Qué analiza?</td>
              <td className="px-4 py-2 text-gray-900">Negocio, finanzas, industria</td>
              <td className="px-4 py-2 text-gray-500">Gráficos de precio y volumen</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 text-gray-600">Horizonte temporal</td>
              <td className="px-4 py-2 text-gray-900">Meses a años</td>
              <td className="px-4 py-2 text-gray-500">Minutos a semanas</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-600">Pregunta central</td>
              <td className="px-4 py-2 text-gray-900">¿Cuánto vale?</td>
              <td className="px-4 py-2 text-gray-500">¿Hacia dónde va el precio?</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 text-gray-600">Referentes</td>
              <td className="px-4 py-2 text-gray-900">Buffett, Graham, Lynch</td>
              <td className="px-4 py-2 text-gray-500">Livermore, O'Neil</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AlertBox type="tip" title="¿Se pueden combinar?">
        Sí. Muchos inversores usan el análisis fundamental para seleccionar <em>qué</em> comprar, y el
        técnico para decidir <em>cuándo</em> entrar. Pero el análisis fundamental viene siempre primero:
        elegís la empresa, luego buscás el mejor momento.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">La filosofía del inversor de largo plazo</h2>
      <p className="text-gray-700 mb-4">
        El análisis fundamental es la herramienta del inversor paciente. Warren Buffett, el mayor exponente
        de este enfoque, dice que su período de tenencia favorito es <em>"para siempre"</em>. No porque
        nunca venda, sino porque busca negocios tan buenos que no necesite venderlos.
      </p>
      <p className="text-gray-700 mb-4">
        Este horizonte largo es una ventaja: mientras el mercado está ocupado reaccionando a los tweets
        de la semana, vos podés enfocarte en si la empresa va a valer más dentro de 5 años.
      </p>

      <AlertBox type="warning" title="Error frecuente: confundir precio con valor">
        Que una acción haya subido un 50% no la hace más valiosa; la hace más cara. Que haya bajado
        un 30% no la hace peor negocio; puede hacerla más atractiva. El precio es lo que pagás,
        el valor es lo que obtenés.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Margen de Seguridad</h2>
      <p className="text-gray-700 mb-4">
        Introducido por Graham en su libro <em>El Inversor Inteligente</em>, el{' '}
        <Tooltip text="La diferencia entre el valor intrínseco estimado y el precio de compra. Actúa como cushion (amortiguador) si tu análisis tiene errores.">
          margen de seguridad
        </Tooltip>{' '}
        es el principio más importante del análisis fundamental. Si comprás $1 por $0.70, tenés un 30%
        de margen: podés estar bastante equivocado en tu análisis y aún así no perder dinero.
      </p>
      <p className="text-gray-700 mb-6">
        El margen de seguridad compensa algo crítico: tus estimaciones de valor intrínseco <strong>siempre
        son aproximaciones</strong>. El futuro es incierto. El margen te protege de esa incertidumbre.
      </p>

      <AlertBox type="info" title="¿Cuánto margen de seguridad necesito?">
        Depende del riesgo del negocio. Para empresas estables y predecibles, un 15-20% puede ser
        suficiente. Para negocios más inciertos o cíclicos, muchos inversores exigen 30-40% o más.
        No hay un número mágico: es juicio, contexto y tolerancia al riesgo personal.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={1} />
    </LessonLayout>
  )
}
