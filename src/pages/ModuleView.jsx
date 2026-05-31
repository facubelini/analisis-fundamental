import { useParams, Link } from 'react-router-dom'
import Module01 from './modules/Module01.jsx'
import Module02 from './modules/Module02.jsx'
import Module03 from './modules/Module03.jsx'
import Module04 from './modules/Module04.jsx'
import Module05 from './modules/Module05.jsx'
import Module06 from './modules/Module06.jsx'
import Module07 from './modules/Module07.jsx'
import Module08 from './modules/Module08.jsx'
import Module09 from './modules/Module09.jsx'
import Module10 from './modules/Module10.jsx'
import Module11 from './modules/Module11.jsx'
import Module12 from './modules/Module12.jsx'

const MODULE_MAP = {
  '1': Module01, '2': Module02, '3': Module03, '4': Module04,
  '5': Module05, '6': Module06, '7': Module07, '8': Module08,
  '9': Module09, '10': Module10, '11': Module11, '12': Module12,
}

export default function ModuleView() {
  const { moduleId } = useParams()
  const ModuleComponent = MODULE_MAP[moduleId]
  if (!ModuleComponent) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Módulo no encontrado</h1>
        <Link to="/curso" className="text-indigo-600 hover:underline">← Volver al curso</Link>
      </div>
    )
  }
  return <ModuleComponent />
}
