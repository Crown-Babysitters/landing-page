import { SectionHead } from './SectionHead'

type Req = { icon: string; bg: string; title: string; text: string; link?: { href: string; label: string } }

const docs: Req[] = [
  { icon: '🎂', bg: 'bg-teal-light', title: 'Mayor de 18 años', text: 'Lo verificamos con tu cédula de identidad.' },
  { icon: '🪪', bg: 'bg-rose-light', title: 'Cédula de identidad vigente', text: 'Una foto o escaneo por ambos lados.' },
  {
    icon: '📄',
    bg: 'bg-denim-light',
    title: 'Certificado de antecedentes',
    text: 'Emitido hace menos de 30 días.',
    link: { href: 'https://www.registrocivil.cl/principal/servicios-en-linea', label: 'Sácalo en línea ↗' },
  },
  {
    icon: '🛡️',
    bg: 'bg-leaf-light',
    title: 'Habilitada para trabajar con menores',
    text: 'Haz la consulta de inhabilidades en el Registro Civil.',
    link: { href: 'https://inhabilidades.srcei.cl/ConsInhab/consultaInhabilidad.do', label: 'Consultar en línea ↗' },
  },
  { icon: '🎒', bg: 'bg-pink-light', title: 'Certificado de alumno regular o título', text: 'De una universidad o instituto.' },
]

const extras: Req[] = [
  {
    icon: '🧸',
    bg: 'bg-teal-light',
    title: 'Experiencia cuidando niños',
    text: 'Formal o informal: también cuenta cuidar hermanos, sobrinos, primos o similares.',
  },
  {
    icon: '📞',
    bg: 'bg-plum-light',
    title: 'Dos referencias',
    text: 'Personas que te hayan visto cuidar niños, idealmente familias o empleadores anteriores.',
  },
  { icon: '🎓', bg: 'bg-mocha-light', title: 'Tiempo para la Academia Crown', text: '11 horas online, a tu ritmo, dentro de 30 días.' },
]

function ReqGrid({ items, cols }: { items: Req[]; cols: string }) {
  return (
    <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-[18px] ${cols}`}>
      {items.map((r) => (
        <li
          key={r.title}
          className="reveal flex flex-row items-start gap-3.5 rounded-[20px] border border-[var(--border)] bg-white p-[18px] sm:flex-col sm:gap-3 sm:p-[22px] sm:last:odd:col-span-full lg:last:odd:col-span-1"
        >
          <span aria-hidden className={`flex size-[42px] shrink-0 items-center justify-center rounded-xl text-[19px] ${r.bg}`}>
            {r.icon}
          </span>
          <div>
            <h3 className="mt-0.5 mb-1 text-[16.5px]">{r.title}</h3>
            <p className="text-[13.5px] leading-[1.55] text-plum-muted">{r.text}</p>
            {r.link && (
              <a
                href={r.link.href}
                target="_blank"
                rel="noopener"
                className="mt-2 inline-block text-[13px] font-semibold underline underline-offset-[3px]"
              >
                {r.link.label}
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Requirements() {
  return (
    <section id="requisitos" className="relative z-[1] pb-[100px]">
      <div className="wrap">
        <SectionHead eyebrow="Requisitos" title="Lo que necesitas para postular">
          Una lista corta para que llegues preparada. Todo lo subes o lo completas en el paso a paso.
        </SectionHead>
        <p className="mb-3.5 text-[12.5px] font-semibold tracking-[.12em] uppercase">Documentos que vas a subir</p>
        <ReqGrid items={docs} cols="lg:grid-cols-5" />
        <p className="mt-[30px] mb-3.5 text-[12.5px] font-semibold tracking-[.12em] uppercase">Además</p>
        <ReqGrid items={extras} cols="lg:grid-cols-3" />
      </div>
    </section>
  )
}
