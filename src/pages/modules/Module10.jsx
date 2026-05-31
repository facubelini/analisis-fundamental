import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 10)

export default function Module10() {
  return (
    <LessonLayout
      moduleId={10}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">Cuando los números no cuentan toda la historia</h2>
      <p className="text-gray-700 mb-4">
        Los estados financieros son el pasado. Te muestran lo que la empresa <em>ya hizo</em>.
        Pero como inversor, lo que te importa es el futuro: ¿seguirá siendo un gran negocio en 5,
        10 o 20 años? Para eso, el{' '}
        <Tooltip text="Análisis que evalúa factores no cuantificables: calidad del modelo de negocio, ventajas competitivas, calidad de la gerencia, cultura organizacional, riesgos regulatorios, tendencias de la industria.">
          análisis cualitativo
        </Tooltip>{' '}
        es indispensable.
      </p>
      <p className="text-gray-700 mb-6">
        Charlie Munger, socio de Buffett, decía: <em>"Invertí en negocios que hasta un tonto podría
        manejar, porque tarde o temprano algún tonto lo va a manejar."</em> El moat es lo que hace
        que la empresa sobreviva incluso a la mala gestión.
      </p>

      <AlertBox type="key-concept" title="¿Qué es el 'moat' competitivo?">
        El término{' '}
        <Tooltip text="Del inglés 'moat' (foso de castillo). Concepto popularizado por Buffett para describir las ventajas competitivas duraderas que protegen la rentabilidad de una empresa de la competencia, igual que un foso protege un castillo.">
          moat
        </Tooltip>{' '}
        describe las barreras que protegen a una empresa de la competencia. Un negocio con moat amplio
        puede mantener altos márgenes y ROIC durante décadas. Sin moat, los competidores erosionan
        los márgenes hasta niveles mediocres.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Los 5 Tipos de Moat</h2>

      <div className="space-y-4 mb-6">
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-4 py-3">
            <h3 className="text-white font-bold">1. Activos Intangibles (Marcas y Patentes)</h3>
          </div>
          <div className="px-4 py-3 text-sm text-gray-700">
            <p className="mb-2">Una marca fuerte permite cobrar más por el mismo producto. Los clientes pagan $5 por Coca-Cola
            cuando hay una genérica a $1 al lado. Las patentes crean monopolios temporales en pharma y tecnología.</p>
            <p className="text-gray-500 italic">Ejemplos: Coca-Cola, Louis Vuitton, Pfizer (patentes), Disney</p>
          </div>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-purple-600 px-4 py-3">
            <h3 className="text-white font-bold">2. Efecto de Red</h3>
          </div>
          <div className="px-4 py-3 text-sm text-gray-700">
            <p className="mb-2">
              El{' '}
              <Tooltip text="Network effect: el valor del producto/servicio aumenta para todos los usuarios cuando hay más usuarios. Crea un ciclo virtuoso difícil de romper.">
                efecto de red
              </Tooltip>{' '}
              ocurre cuando más usuarios hacen el producto más valioso para todos. LinkedIn tiene valor
              porque todos están ahí. El sistema de pagos Visa es poderoso porque lo aceptan en todas partes.
            </p>
            <p className="text-gray-500 italic">Ejemplos: Visa/Mastercard, LinkedIn, Facebook, Airbnb</p>
          </div>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-green-600 px-4 py-3">
            <h3 className="text-white font-bold">3. Costos de Cambio (Switching Costs)</h3>
          </div>
          <div className="px-4 py-3 text-sm text-gray-700">
            <p className="mb-2">Cuando cambiar de proveedor es caro, difícil o riesgoso, los clientes se quedan aunque haya
            alternativas más baratas. El ERP de SAP integrado en todos los procesos de una empresa es casi imposible
            de reemplazar sin enormes costos y riesgos.</p>
            <p className="text-gray-500 italic">Ejemplos: SAP, Oracle, Salesforce, Bloomberg Terminal</p>
          </div>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-orange-600 px-4 py-3">
            <h3 className="text-white font-bold">4. Ventajas de Costos</h3>
          </div>
          <div className="px-4 py-3 text-sm text-gray-700">
            <p className="mb-2">Producir a menor costo que cualquier competidor permite ganar en precio o en margen.
            Las economías de escala de Amazon o Walmart les permiten ofrecer precios que los competidores
            no pueden igualar sin perder dinero.</p>
            <p className="text-gray-500 italic">Ejemplos: Amazon, Walmart, Costco, Rio Tinto (costos mineros)</p>
          </div>
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-teal-600 px-4 py-3">
            <h3 className="text-white font-bold">5. Activos Irremplazables</h3>
          </div>
          <div className="px-4 py-3 text-sm text-gray-700">
            <p className="mb-2">Algunas empresas controlan recursos o posiciones que simplemente no se pueden replicar:
            minas en ubicaciones privilegiadas, licencias exclusivas, puentes, aeropuertos. Nadie puede
            construir otro aeropuerto de Heathrow.</p>
            <p className="text-gray-500 italic">Ejemplos: Ferrovial (aeropuertos), minas de potasio en Saskatchewan</p>
          </div>
        </div>
      </div>

      <AlertBox type="warning" title="Señales de que el moat se está erosionando">
        <ul className="space-y-1 mt-1">
          <li>Los márgenes caen consistentemente año a año.</li>
          <li>Nuevos competidores ganan participación de mercado.</li>
          <li>La empresa tiene que bajar precios para retener clientes.</li>
          <li>El ROIC cae y se acerca al WACC.</li>
          <li>Los clientes hablan cada vez más de alternativas.</li>
        </ul>
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Evaluando la Calidad de la Gerencia</h2>
      <p className="text-gray-700 mb-4">
        La mejor empresa del mundo puede destruirse con una gerencia mediocre. Y negocios difíciles
        pueden prosperar con líderes excepcionales. Evaluar a la gerencia es parte esencial del
        análisis cualitativo.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h3 className="font-bold text-green-900 mb-2">Buenas señales de gerencia</h3>
          <ul className="text-sm text-green-800 space-y-1">
            <li>Directivos con mucho capital propio invertido en la empresa</li>
            <li>Historial de cumplir lo que prometen</li>
            <li>Comunicación transparente, incluso de los errores</li>
            <li>Asignación de capital sensata (no sobrerpagan en adquisiciones)</li>
            <li>Compensación ligada a resultados reales de largo plazo</li>
          </ul>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h3 className="font-bold text-red-900 mb-2">Señales de alerta en gerencia</h3>
          <ul className="text-sm text-red-800 space-y-1">
            <li>Salarios de CEO muy por encima del sector</li>
            <li>Adquisiciones frecuentes y caras que no crean valor</li>
            <li>Metas que siempre se "ajustan" cuando no se cumplen</li>
            <li>Insider selling masivo (venden sus propias acciones)</li>
            <li>Falta de transparencia o cambios frecuentes de CFO/auditor</li>
          </ul>
        </div>
      </div>

      <AlertBox type="tip" title="El 'skin in the game': la mejor señal">
        Cuando el CEO tiene la mayoría de su patrimonio personal en acciones de la empresa,
        sus intereses se alinean con los tuyos como accionista. No solo busca el salario o el bono:
        quiere que la empresa crezca en valor. Buscá founders-CEO o directivos con posiciones
        accionariales significativas.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Modelo de Negocio: preguntas clave</h2>
      <p className="text-gray-700 mb-4">
        Antes de analizar cualquier número, debés entender bien cómo gana dinero la empresa:
      </p>

      <div className="space-y-2 mb-6">
        {[
          { q: '¿Cómo genera ingresos?', d: '¿Venta única, suscripción recurrente, comisiones, publicidad? Los negocios de ingresos recurrentes (SaaS, seguros) son más predecibles y valiosos.' },
          { q: '¿Por qué los clientes no se van a la competencia?', d: 'Esta es la pregunta del moat. Si no hay una buena respuesta, hay problema.' },
          { q: '¿Qué pasa si el sector se contrae?', d: '¿La empresa puede sobrevivir una recesión? ¿Su producto es discrecional o esencial?' },
          { q: '¿Puede crecer sin necesitar mucho capital?', d: 'Los mejores negocios escalan con bajo CAPEX. Software, marcas, plataformas digitales.' },
          { q: '¿Quiénes son los competidores y cómo se diferencian?', d: 'Entender la dinámica competitiva del sector es clave para proyectar márgenes futuros.' },
        ].map((item, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-3">
            <p className="font-medium text-gray-900 text-sm mb-1">{item.q}</p>
            <p className="text-gray-600 text-sm">{item.d}</p>
          </div>
        ))}
      </div>

      <ExampleBox
        company="Comparando dos negocios de comida"
        data={[
          { label: 'Empresa A: Restaurante tradicional', value: '' },
          { label: '  Moat', value: 'Muy bajo (fácil de replicar)' },
          { label: '  Escalabilidad', value: 'Baja (cada local = más CAPEX)' },
          { label: '  Riesgo de disrupción', value: 'Alto (delivery, dark kitchens)' },
          { label: 'Empresa B: Marca de salsas premium', value: '' },
          { label: '  Moat', value: 'Medio-alto (marca + lealtad)' },
          { label: '  Escalabilidad', value: 'Alta (distribución = escala)' },
          { label: '  Riesgo de disrupción', value: 'Bajo (la marca protege)' },
        ]}
      >
        <p>
          Aunque ambas son empresas de comida, sus perfiles cualitativos son completamente distintos.
          La marca de salsas tiene moat, escala y menor riesgo de disrupción. El restaurante
          individual depende del local, el chef y la moda. El análisis cualitativo revela esto
          antes de ver cualquier número.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Riesgos Cualitativos que no aparecen en el balance</h2>

      <AlertBox type="warning" title="Los grandes riesgos son los que no ves venir">
        <ul className="space-y-1 mt-1">
          <li><strong>Disrupciones tecnológicas:</strong> Kodak no fue destruida por otra empresa de fotos, sino por el digital.</li>
          <li><strong>Cambios regulatorios:</strong> nuevas leyes pueden cambiar la economía de un negocio de un año al otro.</li>
          <li><strong>Concentración de clientes:</strong> si el 50% de ingresos viene de un cliente, la pérdida de ese cliente es catastrófica.</li>
          <li><strong>Dependencia de proveedores:</strong> si un proveedor único puede subir precios o cortarte el suministro, sos vulnerable.</li>
          <li><strong>Riesgo clave de persona:</strong> negocios que dependen de un solo fundador-CEO son más frágiles.</li>
        </ul>
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={10} />
    </LessonLayout>
  )
}
