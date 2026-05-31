import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 11)

export default function Module11() {
  return (
    <LessonLayout moduleId={11} title={moduleData.title} icon={moduleData.icon} duration={moduleData.duration} difficulty={moduleData.difficulty}>

      <AlertBox type="info" title="El contexto macro importa">
        La mejor empresa del mundo puede tener un año terrible si la industria colapsa o si las tasas
        de interés suben drásticamente. El análisis macro no reemplaza al análisis de empresa, pero
        ignorarlo es un error que puede ser muy costoso.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Ciclo Económico</h2>
      <p className="text-gray-700 mb-4">
        La economía se mueve en ciclos: expansión → pico → contracción → recuperación. Distintos sectores
        se comportan diferente en cada fase. Entenderlo te ayuda a contextualizar tus inversiones.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 text-sm">
        {[
          { fase: 'Expansión', color: 'green', desc: 'Consumo, industria, tecnología lideran', icon: '📈' },
          { fase: 'Pico', color: 'yellow', desc: 'Cuidado con valoraciones elevadas', icon: '⚠️' },
          { fase: 'Contracción', color: 'red', desc: 'Defensivos y utilities resisten mejor', icon: '📉' },
          { fase: 'Recuperación', color: 'blue', desc: 'Cíclicos e industriales vuelven primero', icon: '🔄' },
        ].map(({ fase, color, desc, icon }) => (
          <div key={fase} className={`bg-${color}-50 border border-${color}-200 rounded-xl p-3 text-center`}>
            <div className="text-2xl mb-1">{icon}</div>
            <div className={`font-semibold text-${color}-900 mb-1`}>{fase}</div>
            <div className={`text-xs text-${color}-700`}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="mb-6">
        <div className="font-semibold text-gray-900 mb-3">Sectores Defensivos vs Cíclicos</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="font-semibold text-green-900 mb-2">🛡️ Sectores Defensivos</div>
            <ul className="space-y-1 text-green-800">
              <li>• Consumo básico (alimentos, bebidas, higiene)</li>
              <li>• Salud (farma, hospitales)</li>
              <li>• Utilities (electricidad, agua, gas)</li>
              <li>• Telecomunicaciones</li>
            </ul>
            <div className="text-xs text-green-600 mt-2">Demanda inelástica: la gente sigue compriendo en recesión</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
            <div className="font-semibold text-orange-900 mb-2">🎢 Sectores Cíclicos</div>
            <ul className="space-y-1 text-orange-800">
              <li>• Automotriz, construcción</li>
              <li>• Viajes y turismo</li>
              <li>• Materiales básicos</li>
              <li>• Bienes de capital industriales</li>
            </ul>
            <div className="text-xs text-orange-600 mt-2">Muy sensibles al ciclo económico y al nivel de confianza</div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Tasas de Interés e Inflación</h2>

      <AlertBox type="key-concept" title="Tasas altas = descuento mayor = valuaciones más bajas">
        En un DCF, la tasa de descuento es el denominador. Si sube, el valor presente de los flujos futuros
        baja. Las empresas de alto crecimiento (con más valor en el futuro lejano) son las más impactadas
        cuando suben las tasas.
      </AlertBox>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
        <div className="border border-gray-200 rounded-xl p-4">
          <div className="font-semibold text-gray-900 mb-2">📊 Inflación alta puede beneficiar a...</div>
          <ul className="space-y-1 text-gray-700">
            <li>✓ Empresas con <strong>pricing power</strong> (pueden subir precios)</li>
            <li>✓ Commodities y energía</li>
            <li>✓ Real estate</li>
          </ul>
        </div>
        <div className="border border-gray-200 rounded-xl p-4">
          <div className="font-semibold text-gray-900 mb-2">📉 Inflación alta puede perjudicar a...</div>
          <ul className="space-y-1 text-gray-700">
            <li>✗ Empresas sin poder de fijación de precios</li>
            <li>✗ Negocios intensivos en insumos</li>
            <li>✗ Bonos y activos de renta fija</li>
          </ul>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Las 5 Fuerzas de Porter</h2>
      <p className="text-gray-700 mb-4">
        Michael Porter identificó 5 fuerzas que determinan la rentabilidad de una industria. Cuanto
        más favorables son para las empresas del sector, más fácil sostener rentabilidad a largo plazo.
      </p>

      <div className="space-y-3 mb-6">
        {[
          {
            num: '1', force: 'Rivalidad entre competidores',
            desc: '¿Cuántos competidores hay? ¿Es una guerra de precios o hay diferenciación?',
            bad: 'Muchos competidores similares → guerra de precios → márgenes comprimidos',
            good: 'Pocos competidores o diferenciados → más poder de fijación de precios',
          },
          {
            num: '2', force: 'Amenaza de nuevos entrantes',
            desc: '¿Es fácil que alguien nuevo entre al mercado?',
            bad: 'Sin barreras de entrada → cualquiera puede copiar tu negocio',
            good: 'Altas barreras (capital, regulación, marca, red) → protección natural',
          },
          {
            num: '3', force: 'Amenaza de sustitutos',
            desc: '¿Qué otros productos/servicios satisfacen la misma necesidad?',
            bad: 'Netflix no compite solo con otros cines: compite con todo lo que usa el tiempo libre',
            good: 'Sin sustitutos claros → cliente no tiene alternativa',
          },
          {
            num: '4', force: 'Poder de proveedores',
            desc: '¿Tienen los proveedores poder para subir precios?',
            bad: 'Un solo proveedor clave → puede exigir condiciones',
            good: 'Muchos proveedores intercambiables → poder de negociación alto',
          },
          {
            num: '5', force: 'Poder de compradores/clientes',
            desc: '¿Pueden los clientes presionar para bajar precios?',
            bad: 'Clientes grandes y concentrados → pueden negociar agresivamente',
            good: 'Millones de clientes pequeños → ninguno tiene poder individual',
          },
        ].map((f) => (
          <div key={f.num} className="border border-gray-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{f.num}</span>
              <div>
                <div className="font-semibold text-gray-900">{f.force}</div>
                <div className="text-sm text-gray-600 mt-1">{f.desc}</div>
                <div className="text-xs text-red-600 mt-1">⚠ {f.bad}</div>
                <div className="text-xs text-green-700">✓ {f.good}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AlertBox type="tip" title="La empresa ideal está en la industria ideal">
        Buscás empresas donde las 5 fuerzas sean favorables: pocos rivales fuertes, altas barreras,
        sin sustitutos, proveedores fragmentados, clientes cautivos. Ese contexto les permite sostener
        márgenes y retornos elevados durante décadas.
      </AlertBox>

      <ExampleBox
        company="Comparación: Aerolínea vs Software B2B"
        data={[
          { label: 'Rivalidad', value: 'Aerolínea: alta | Software: media' },
          { label: 'Barreras de entrada', value: 'Aerolínea: altas (capital) | Software: bajas-medias' },
          { label: 'Sustitutos', value: 'Aerolínea: trenes, autos | Software: competidores' },
          { label: 'Poder proveedores', value: 'Aerolínea: alto (Boeing/Airbus) | Software: bajo' },
          { label: 'Poder clientes', value: 'Aerolínea: alto (booking) | Software: bajo (switching costs)' },
          { label: 'Margen operativo histórico', value: 'Aerolínea: <5% | Software B2B: >20%', highlight: true },
        ]}
      >
        <p>Las aerolineas sufren en casi todas las fuerzas de Porter. El software B2B especializado,
        especialmente con switching costs altos, tiene un perfil mucho más favorable — lo que explica
        la diferencia histórica en márgenes y retornos para los accionistas.</p>
      </ExampleBox>

      <QuizSection questions={moduleData.quiz} moduleId={11} />
    </LessonLayout>
  )
}
