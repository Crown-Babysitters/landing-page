import heroPhoto from '../assets/hero-ninieras.jpg'
import logo from '../assets/logo-crown.png'

const comunas = [
  { label: '🏡 Vitacura', bg: 'bg-[#EAD1D3]' },
  { label: '🏙️ Las Condes', bg: 'bg-[#CFDAE8]' },
  { label: '🌳 Providencia', bg: 'bg-[#EADFCB]' },
  { label: '✨ Lo Barnechea', bg: 'bg-[#A8B58A]' },
  { label: '🌲 La Reina', bg: 'bg-[#C4A0A5]' },
  { label: '🎓 Ñuñoa', bg: 'bg-[#D9C6D3]' },
]

const floatCards = [
  {
    icon: '💳',
    iconBg: 'bg-[#F6E3E5]',
    name: 'Pago recibido',
    meta: '$18.500 · esta semana',
    pos: 'top-3.5 left-2.5 lg:top-[26px] lg:-left-3.5',
    delay: '0s',
  },
  {
    icon: '👤',
    iconBg: 'bg-[#E9E1F1]',
    name: 'Perfil',
    badge: { text: '✓ Verificado', cls: 'text-[#1f6e52] bg-[#e3f5ec] border-[rgba(31,110,82,.16)]' },
    pos: 'top-10 right-2.5 max-[480px]:top-[66px] lg:top-[58px] lg:-right-[18px]',
    delay: '1.4s',
  },
  {
    icon: '🎓',
    iconBg: 'bg-[#E4EDDA]',
    name: 'Academia Crown',
    badge: { text: '✓ Graduada', cls: 'text-[#5D536C] bg-[#E9E3F4] border-[rgba(93,83,108,.14)]' },
    pos: 'bottom-10 left-2.5 max-[480px]:bottom-[66px] lg:bottom-[26px] lg:-left-3.5',
    delay: '.5s',
  },
  {
    icon: '📍',
    iconBg: 'bg-[#DFE7F2]',
    name: '3 familias cerca',
    meta: 'Providencia',
    pos: 'bottom-3.5 right-2.5 lg:bottom-[58px] lg:-right-[18px]',
    delay: '1s',
  },
]

export function Hero() {
  return (
    <section className="relative z-[1] pt-[130px] pb-[90px] lg:pt-[158px]">
      <div className="wrap grid grid-cols-1 gap-[46px] lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-[60px]">
        {/* Texto */}
        <div className="order-0">
          <p className="mb-4 flex items-center gap-2 text-[15px] font-semibold before:content-['—']">
            ¿Buscas cuidar niños con horarios flexibles y tarifas justas?
          </p>

          <div className="mb-6 flex flex-wrap gap-2.5">
            <span className="neu-pill inline-flex items-center gap-2.5 rounded-full px-[18px] py-[9px] text-[13.5px]">
              <span className="text-sm tracking-[2px] text-star">★</span>
              <span>
                <strong>4,8/5</strong> valorado por babysitters activas
              </span>
            </span>
            <span className="neu-pill inline-flex items-center gap-2 rounded-full px-[18px] py-[9px] text-[13.5px]">
              <span>💰</span>
              <span>
                <strong>Tú propones</strong> tu tarifa
              </span>
            </span>
            <span className="neu-pill inline-flex items-center gap-2 rounded-full px-[18px] py-[9px] text-[13.5px]">
              <span>📍</span>
              <span>
                <strong>Familias</strong> cerca de ti
              </span>
            </span>
          </div>

          <h1 className="mb-5 text-[clamp(38px,5vw,56px)] leading-[1.25] font-normal">
            Las mejores <span className="font-semibold text-gold-logo italic">niñeras y babysitters</span> ya son
            parte de <em className="font-semibold text-gold-logo">Crown Babysitters</em>, solo faltas{' '}
            <span className="gv">tú</span>.
          </h1>

          <p className="mb-8 max-w-[500px] text-[17.5px] text-plum-muted">
            ✨ Sin CV. Postula con un paso a paso pensado para niñeras reales: cuéntanos quién eres, tu experiencia y
            si cumples los requisitos. Si quedas, te ayudamos a profundizar en el cuidado infantil en casa y empiezas a
            recibir solicitudes de familias.
          </p>

          <div className="overflow-hidden rounded-[22px] border border-[var(--border)] shadow-soft">
            <img src={heroPhoto} alt="Niñeras Crown sonriendo en un parque" className="block h-auto w-full" />
          </div>
        </div>

        {/* Tarjeta de la corona */}
        <div className="relative order-2 h-[380px] max-[480px]:h-[430px] lg:order-none lg:mt-[150px] lg:h-[400px]">
          <div className="badge-frame absolute inset-0 z-0 flex flex-col items-center justify-center gap-3 overflow-hidden rounded-[28px] border border-[var(--border)] p-6 text-center shadow-soft sm:gap-[18px] sm:p-10">
            <img src={logo} alt="Crown Babysitters Academy" className="relative z-[1] size-[84px] object-contain sm:size-[104px]" />
            <h3 className="relative z-[1] mt-1.5 text-[21px] text-cream-soft sm:text-[23px]">Crown Babysitters</h3>
          </div>

          {floatCards.map((c) => (
            <div
              key={c.name}
              className={`absolute z-[2] flex animate-float items-center gap-[9px] rounded-full border border-[var(--border)] bg-white py-[7px] pr-3.5 pl-[7px] shadow-soft motion-reduce:animate-none ${c.pos}`}
              style={{ animationDelay: c.delay }}
            >
              <div className={`flex size-[30px] shrink-0 items-center justify-center rounded-full text-sm ${c.iconBg}`}>
                {c.icon}
              </div>
              <div>
                <div className="text-[13px] leading-tight font-semibold">{c.name}</div>
                <div className="mt-px flex items-center gap-1 text-[11.5px] text-plum-muted">
                  {c.meta}
                  {c.badge && (
                    <span
                      className={`mt-1 inline-flex items-center rounded-full border px-[7px] py-0.5 text-[10.5px] font-semibold whitespace-nowrap ${c.badge.cls}`}
                    >
                      {c.badge.text}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comunas */}
        <div className="order-1 mt-2 border-t border-[rgba(70,60,84,.16)] pt-[26px] lg:order-none lg:col-span-2">
          <p className="mb-7 text-sm font-semibold min-[1100px]:mb-10">Buscamos babysitters activas en:</p>
          <div className="flex flex-wrap gap-2.5 min-[1100px]:grid min-[1100px]:grid-cols-6 min-[1100px]:gap-3">
            {comunas.map((c) => (
              <span
                key={c.label}
                className={`rounded-full border border-[rgba(45,58,71,.15)] px-4 py-2 text-sm font-semibold min-[1100px]:flex min-[1100px]:items-center min-[1100px]:justify-center min-[1100px]:px-2.5 min-[1100px]:py-3.5 min-[1100px]:text-[15px] ${c.bg}`}
              >
                {c.label}
              </span>
            ))}
          </div>
          <p className="mt-[18px] max-w-[640px] rounded-2xl border border-[rgba(203,196,227,.7)] bg-lavender-pale px-[18px] py-3 text-sm leading-[1.45] min-[1100px]:mt-[22px]">
            ¿No ves tu comuna? Tranquila: estamos partiendo en Santiago y pronto llegaremos a más lugares de Chile.
            Crown también será para ti 👑
          </p>
        </div>
      </div>
    </section>
  )
}
