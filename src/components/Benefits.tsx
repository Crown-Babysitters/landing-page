import { SectionHead } from './SectionHead'

const benefits = [
  {
    icon: '📆',
    iconCls: 'bg-white',
    title: 'Tú eliges tus horarios',
    text: 'Trabaja full-time, part-time u ocasional. Postulas a los servicios que calcen con tu disponibilidad.',
    featured: true,
  },
  {
    icon: '💰',
    iconCls: 'bg-rose-light text-rose-deep',
    title: 'Tarifa justa',
    text: 'Tú propones tu tarifa o aceptas el valor por hora que te ofrecen las familias.',
  },
  {
    icon: '🛡️',
    iconCls: 'bg-denim-light text-denim-deep',
    title: 'Pagos seguros y puntuales',
    text: 'Los pagos se efectúan a través de la app. Nada de efectivo ni esperas eternas a que te transfieran.',
  },
  {
    icon: '🎓',
    iconCls: 'bg-leaf-light text-leaf-deep',
    title: 'Academia Crown',
    text: 'Antes de tu primer trabajo te formamos en el cuidado infantil en casa, para que llegues preparada y con más confianza.',
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="relative z-[1] pb-[100px]">
      <div className="wrap">
        <SectionHead eyebrow="Por qué unirte a Crown" title="Trabaja en tus términos, con respaldo real" />
        <div className="grid grid-cols-1 gap-5 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div
              key={b.title}
              className={`reveal flex min-h-[190px] flex-col justify-end rounded-[20px] border p-7 ${
                b.featured
                  ? 'border-[#CBC4E3] bg-linear-160 from-[#EFEAF8] to-[#DCD3EE]'
                  : 'border-[var(--border)] bg-white'
              }`}
            >
              <div className={`mb-3.5 flex size-[38px] items-center justify-center rounded-[10px] text-[17px] ${b.iconCls}`}>
                {b.icon}
              </div>
              <h3 className="mb-2 text-lg">{b.title}</h3>
              <p className={`text-[13.5px] ${b.featured ? 'text-[#5A4F70]' : 'text-plum-muted'}`}>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
