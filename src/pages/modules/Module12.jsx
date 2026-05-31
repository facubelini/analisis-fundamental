import { Link } from 'react-router-dom'
import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 12)

const CHECKLIST = [
  { num: 1, item: '¿Entiendo el negocio?', detail: '¿Puedo explicarlo en 3 oraciones simples? ¿Cómo gana dinero? ¿Qué vende y a quién?' },
  { num: 2, item: '¿Tiene ventaja competitiva (moat)?', detail: '¿Qué le impide a un competidor con capital ilimitado quitarle clientes? ¿Es durable?' },
  { num: 3, item: '¿Confío en la gerencia?', detail: '¿Tienen skin in the game? ¿Su historial de asignación de capital es bueno? ¿Son honestos en los comunicados?' },
  { num: 4, item: '¿Los estados financieros son sólidos?', detail: 'FCF positivo y creciente, márgenes estables o en expansión, sin manipulaciones contables.' },
  { num: 5, item: '¿La rentabilidad es sostenible?', detail: 'ROE, ROA, ROIC consistentemente buenos. ROIC > WACC durante varios años.' },
  { num: 6, item: '¿El nivel de deuda es manejable?', detail: 'Deuda Neta/EBITDA razonable. Cobertura de intereses holgada. Sin vencimientos críticos inminentes.' },
  { num: 7, item: '¿Calculé el valor intrínseco?', detail: 'DCF con análisis de sensibilidad + múltiplos comparables como sanity check.' },
  { num: 8, item: '¿Hay margen de seguridad?', detail: 'El precio de compra está suficientemente por debajo del valor intrínseco estimado.' },
  { num: 9, item: '¿Identifiqué los riesgos clave?', detail: '¿Qué podría hacer que la tesis sea incorrecta? ¿Qué eventos invalidarían la inversión?' },
]

export default function Module12() {
  return (
    <LessonLayout moduleId={12} title={moduleData.title} icon={moduleData.icon} duration={moduleData.duration} difficulty={moduleData.difficulty}>

      <AlertBox type="key-concept" title="¿Qué es una tesis de inversión?">
        Una tesis de inversión es un argumento claro y documentado de <strong>por qué</strong> creés que
        una empresa vale más de lo que el mercado paga hoy, <strong>qué tiene que pasar</strong> para que
        eso se realice, y <strong>cuándo considerarías que te equivocaste</strong> y revisarías tu posición.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">El Checklist del Análisis Fundamental</h2>
      <p className="text-gray-700 mb-4">
        Un checklist es disciplina: te fuerza a cubrir todos los ángulos relevantes incluso cuando
        estás entusiasmado con una inversión. Los mejores inversores usan checklists para evitar
        errores por omisión o sesgo de confirmación.
      </p>

      <div className="space-y-3 mb-8">
        {CHECKLIST.map(({ num, item, detail }) => (
          <div key={num} className="flex gap-3 border border-gray-200 rounded-xl p-4 hover:border-indigo-200 transition-colors">
            <div className="flex-shrink-0 w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-sm font-bold">
              {num}
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-0.5">□ {item}</div>
              <div className="text-sm text-gray-600">{detail}</div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Estructura de una Tesis de Inversión</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
        {[
          { title: '1. El Negocio', items: ['¿Qué hace la empresa?', '¿Cómo genera ingresos?', '¿En qué industria compite?'] },
          { title: '2. Ventaja Competitiva', items: ['Tipo de moat', '¿Cuánto dura?', '¿Hay riesgo de erosión?'] },
          { title: '3. Análisis Financiero', items: ['Ratios de valoración', 'Ratios de rentabilidad', 'Deuda y liquidez'] },
          { title: '4. Valoración', items: ['DCF (base / optimista / pesimista)', 'Múltiplos comparables', 'Precio objetivo + MoS'] },
          { title: '5. Riesgos y Catalizadores', items: ['¿Qué puede salir mal?', '¿Qué puede acelerar el valor?', 'Criterios de salida'] },
          { title: '6. Conclusión', items: ['Veredicto: comprar / esperar / evitar', 'Precio de entrada objetivo', 'Horizonte temporal'] },
        ].map(({ title, items }) => (
          <div key={title} className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <div className="font-semibold text-gray-900 mb-2">{title}</div>
            <ul className="space-y-1 text-gray-600">
              {items.map(i => <li key={i}>• {i}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <AlertBox type="warning" title="Una tesis no es para siempre">
        Una tesis de inversión no es un contrato. Si cambian los hechos fundamentales (el moat se erosiona,
        la gerencia decepciona, aparece un competidor disruptivo), revisá tu posición aunque no hayas
        llegado al precio objetivo. Las mejores tesis se actualizan con nueva información.
      </AlertBox>

      <ExampleBox
        company="Tesis ejemplo: SoftCo B2B (empresa ficticia)"
        data={[
          { label: 'Negocio', value: 'Software de gestión para pymes, SaaS' },
          { label: 'Moat', value: 'Switching costs altos + efecto de red leve' },
          { label: 'ROE', value: '28%' },
          { label: 'Deuda Neta / EBITDA', value: '-0.3x (caja neta!)' },
          { label: 'Margen neto', value: '22%' },
          { label: 'Crecimiento ingresos', value: '18% anual (últimos 3 años)' },
          { label: 'DCF - Valor estimado', value: '$58/acción', highlight: true },
          { label: 'Precio actual', value: '$38/acción' },
          { label: 'Margen de seguridad', value: '34%', highlight: true },
        ]}
      >
        <p><strong>Tesis:</strong> SoftCo tiene un negocio de alta calidad con switching costs elevados
        (los clientes que migran pierden años de datos e integración). Cotiza con 34% de descuento
        al valor intrínseco estimado en nuestro caso base. El principal riesgo es la entrada de un
        competidor con IA superior. Precio objetivo en 18 meses: $52 (25% upside desde precio actual).
        Vendería si: ROIC cae por debajo del WACC dos trimestres consecutivos.</p>
      </ExampleBox>

      <AlertBox type="tip" title="La pregunta definitiva">
        Antes de invertir, preguntate: <em>"¿Podría explicarle a alguien que no sé de finanzas por qué
        compro esta empresa y por qué al precio actual?"</em>. Si la respuesta es sí, tu tesis es sólida.
        Si no podés explicarlo simplemente, quizás no lo entendés lo suficientemente bien.
      </AlertBox>

      <div className="mt-8 p-6 bg-indigo-50 border border-indigo-200 rounded-xl text-center">
        <p className="text-indigo-900 font-semibold mb-2">🎉 ¡Completaste el curso!</p>
        <p className="text-indigo-700 text-sm mb-4">
          Ahora poné en práctica todo lo aprendido. Ingresá los datos de una empresa real y obtené
          un análisis completo con ratios, DCF interactivo y resumen automático.
        </p>
        <Link
          to="/herramienta"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Ir a la Herramienta de Análisis →
        </Link>
      </div>

      <QuizSection questions={moduleData.quiz} moduleId={12} />
    </LessonLayout>
  )
}
