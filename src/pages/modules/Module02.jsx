import LessonLayout from '../../components/course/LessonLayout.jsx'
import QuizSection from '../../components/course/QuizSection.jsx'
import ExampleBox from '../../components/course/ExampleBox.jsx'
import AlertBox from '../../components/ui/AlertBox.jsx'
import Tooltip from '../../components/ui/Tooltip.jsx'
import modules from '../../data/modules.js'

const moduleData = modules.find((m) => m.id === 2)

export default function Module02() {
  return (
    <LessonLayout
      moduleId={2}
      title={moduleData.title}
      icon={moduleData.icon}
      duration={moduleData.duration}
      difficulty={moduleData.difficulty}
    >
      <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">Por qué necesitás contabilidad</h2>
      <p className="text-gray-700 mb-4">
        No necesitás ser contador para analizar empresas. Pero sí necesitás entender el lenguaje básico
        de los negocios. Los estados financieros son el canal de comunicación entre la empresa y el
        mundo exterior: si no los entendés, tomás decisiones de inversión a ciegas.
      </p>
      <p className="text-gray-700 mb-6">
        En este módulo vas a aprender los conceptos mínimos e imprescindibles: la ecuación contable,
        la diferencia entre devengado y caja, y cómo se clasifican los activos y pasivos.
      </p>

      <AlertBox type="key-concept" title="La ecuación contable fundamental">
        <strong>Activos = Pasivos + Patrimonio Neto</strong>
        <br />
        Todo lo que tiene la empresa (activos) está financiado de alguna forma: con deuda (pasivos) o
        con el capital de los dueños (patrimonio). Esta ecuación <em>siempre</em> está en equilibrio.
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Los tres pilares: Activos, Pasivos y Patrimonio</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="text-2xl mb-2">🏢</div>
          <h3 className="font-bold text-blue-900 mb-1">Activos</h3>
          <p className="text-sm text-blue-700">Lo que la empresa <strong>tiene</strong>: efectivo, maquinaria, inventario, derechos a cobrar, patentes...</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="text-2xl mb-2">📄</div>
          <h3 className="font-bold text-red-900 mb-1">Pasivos</h3>
          <p className="text-sm text-red-700">Lo que la empresa <strong>debe</strong>: préstamos bancarios, cuentas por pagar, deuda en bonos...</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="text-2xl mb-2">👥</div>
          <h3 className="font-bold text-green-900 mb-1">Patrimonio</h3>
          <p className="text-sm text-green-700">Lo que pertenece a los <strong>dueños/accionistas</strong>: capital inicial + ganancias acumuladas.</p>
        </div>
      </div>

      <ExampleBox
        company="Panadería Don Pedro"
        data={[
          { label: 'Horno industrial (activo no corriente)', value: '$30.000' },
          { label: 'Ingredientes en stock (activo corriente)', value: '$5.000' },
          { label: 'Efectivo en caja (activo corriente)', value: '$2.000' },
          { label: 'Total Activos', value: '$37.000', highlight: true },
          { label: 'Préstamo banco (pasivo)', value: '$12.000' },
          { label: 'Deuda a proveedores (pasivo)', value: '$3.000' },
          { label: 'Total Pasivos', value: '$15.000', highlight: true },
          { label: 'Patrimonio Neto (= Activos - Pasivos)', value: '$22.000', highlight: true },
        ]}
      >
        <p>
          Don Pedro tiene activos por $37.000. De eso, $15.000 lo financió con deudas y $22.000
          es capital propio. La ecuación se cumple: <strong>$37.000 = $15.000 + $22.000</strong>.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Activos Corrientes vs. No Corrientes</h2>
      <p className="text-gray-700 mb-4">
        Los activos se clasifican según su{' '}
        <Tooltip text="Qué tan rápido se puede convertir un activo en efectivo. El efectivo es 100% líquido; la maquinaria industrial puede tardar meses en venderse.">
          liquidez
        </Tooltip>
        :
      </p>

      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Tipo</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Definición</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-700">Ejemplos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-4 py-2 font-medium text-green-700">Corriente</td>
              <td className="px-4 py-2 text-gray-600">Se convierte en efectivo en menos de 1 año</td>
              <td className="px-4 py-2 text-gray-600">Caja, cuentas por cobrar, inventario</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="px-4 py-2 font-medium text-blue-700">No corriente</td>
              <td className="px-4 py-2 text-gray-600">Vida útil mayor a 1 año</td>
              <td className="px-4 py-2 text-gray-600">Maquinaria, edificios, patentes, goodwill</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Contabilidad de Devengado vs. Caja</h2>
      <p className="text-gray-700 mb-4">
        Este concepto es crítico y confunde a muchos inversores principiantes. Existen dos formas de
        registrar transacciones:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <h3 className="font-bold text-amber-900 mb-2">Base devengado (accrual)</h3>
          <p className="text-sm text-amber-800">
            Los ingresos y gastos se registran <strong>cuando se generan</strong>, no cuando se mueve
            el efectivo. Si vendés en enero y cobrás en marzo, el ingreso va en <em>enero</em>.
          </p>
        </div>
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
          <h3 className="font-bold text-teal-900 mb-2">Base caja (cash basis)</h3>
          <p className="text-sm text-teal-800">
            Solo se registra cuando hay movimiento real de efectivo. Más simple pero menos preciso
            para negocios con crédito. Las grandes empresas usan devengado.
          </p>
        </div>
      </div>

      <AlertBox type="warning" title="La trampa del devengado">
        Una empresa puede mostrar ganancias récord bajo devengado mientras se queda sin efectivo.
        Si vende mucho a crédito y los clientes no pagan, tiene "ingresos en papel" pero sin caja real.
        Por eso siempre hay que cruzar el estado de resultados con el flujo de efectivo (módulo 5).
      </AlertBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Depreciación: el gasto que no se paga</h2>
      <p className="text-gray-700 mb-4">
        Cuando una empresa compra una máquina por $100.000 que durará 10 años, no registra el gasto
        todo en el año de la compra. En cambio, reparte ese costo: $10.000 por año durante 10 años.
        Ese $10.000 anual es la{' '}
        <Tooltip text="Distribución sistemática del costo de un activo fijo tangible durante su vida útil. Es un gasto contable que reduce la ganancia pero NO implica una salida de efectivo en ese período.">
          depreciación
        </Tooltip>
        .
      </p>

      <AlertBox type="tip" title="Por qué la depreciación importa para inversores">
        La depreciación <strong>reduce la ganancia contable pero no sale efectivo</strong>. Esto crea
        una diferencia entre ganancia neta y flujo de caja real. Muchos análisis suman la depreciación
        a la ganancia neta como punto de partida para estimar el flujo de caja real del negocio (EBITDA).
      </AlertBox>

      <ExampleBox
        company="LogiTech S.A. — Depreciación en práctica"
        data={[
          { label: 'Camión comprado (año 0)', value: '$60.000' },
          { label: 'Vida útil estimada', value: '5 años' },
          { label: 'Depreciación anual (línea recta)', value: '$12.000/año' },
          { label: 'Valor contable año 3', value: '$24.000' },
          { label: '¿Sale efectivo en año 3 por depreciación?', value: 'NO', highlight: true },
        ]}
      >
        <p>
          El camión se compra por $60.000. En el año 1 ya salió el efectivo. Los años 2 al 5,
          la empresa registra $12.000 de "gasto por depreciación" en el estado de resultados,
          lo que reduce su ganancia contable, pero <strong>no sale ningún peso de caja</strong>.
          Esa es la diferencia clave entre contabilidad y flujo de caja real.
        </p>
      </ExampleBox>

      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Amortización: lo mismo pero para intangibles</h2>
      <p className="text-gray-700 mb-6">
        La{' '}
        <Tooltip text="Equivalente a la depreciación pero aplicado a activos intangibles: patentes, marcas registradas, software, licencias, etc.">
          amortización
        </Tooltip>{' '}
        funciona exactamente igual que la depreciación, pero se aplica a activos intangibles.
        Si una farmacéutica compra una patente por $50M con validez de 10 años, amortiza $5M por año.
        Tampoco implica salida de caja anual después de la compra inicial.
      </p>

      <AlertBox type="info" title="¿Qué es el EBITDA y por qué se usa?">
        <strong>EBITDA</strong> = Earnings Before Interest, Taxes, Depreciation and Amortization.
        Al excluir depreciación y amortización (gastos no monetarios), da una mejor aproximación
        al efectivo que genera el negocio. Es una de las métricas más usadas para comparar empresas
        y el denominador de múltiplos de valoración como EV/EBITDA.
      </AlertBox>

      <QuizSection questions={moduleData.quiz} moduleId={2} />
    </LessonLayout>
  )
}
