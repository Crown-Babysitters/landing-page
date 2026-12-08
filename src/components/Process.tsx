import { useEffect, useRef, type CSSProperties } from 'react'
import { SectionHead } from './SectionHead'

const steps = [
  {
    cls: 'bg-rose-light text-rose-deep',
    title: 'Postula sin CV, en unos 15 minutos',
    text: 'Sigue el paso a paso: cuéntanos quién eres, tu experiencia, algo que te caracterice o que destaques de ti, y si cumples con los requisitos.',
  },
  {
    cls: 'bg-denim-light text-denim-deep',
    title: 'Verificación',
    text: 'Validamos tu identidad, antecedentes, estudios y referencias de familias anteriores.',
  },
  {
    cls: 'bg-leaf-light text-leaf-deep',
    title: 'Test situacional',
    text: 'Te planteamos situaciones reales del cuidado de niños para conocer tu forma de trabajar y ver si calza con la visión de Crown.',
  },
  {
    cls: 'bg-teal-light text-teal-deep',
    title: 'Entrevista',
    text: '¡Te queremos conocer! Te contactaremos para una videollamada en la que resolvemos tus dudas, te hacemos algunas preguntas y nos conocemos un poquito mejor.',
  },
  {
    cls: 'bg-plum-light text-plum-deep',
    title: 'Academia Crown',
    text: 'Te enseñamos el arte del cuidado infantil en casa. Completas el curso a tu ritmo (dentro de 1 mes) y te gradúas como Niñera Crown.',
  },
  {
    cls: 'bg-mocha-light text-mocha-deep',
    title: 'Empieza a trabajar',
    text: 'Activa tu perfil y recibe solicitudes de familias que estén cerca de ti.',
  },
]

/**
 * Los pasos aparecen de a uno, unidos por una línea, una sola vez: la primera vez que la sección
 * aparece en pantalla. Cuando sale de la pantalla queda fija y completa.
 */
function useTimelineAnimation() {
  const ref = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const el = ref.current
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!el || reduced || !('IntersectionObserver' in window)) return
    el.classList.add('anim-ready')
    let seen = false
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!seen && e.intersectionRatio >= 0.25) {
            seen = true
            el.classList.add('is-playing')
          } else if (seen && !e.isIntersecting) {
            el.classList.add('is-done')
            io.disconnect()
          }
        }),
      { threshold: [0, 0.25] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

export function Process() {
  const ref = useTimelineAnimation()

  return (
    <section id="proceso" className="relative z-[1] pb-[100px]">
      <div className="wrap">
        <SectionHead eyebrow="Cómo funciona" title="De la postulación a tu primer servicio">
          Un proceso claro, de principio a fin, pensado para que avances rápido y sepas siempre en qué etapa estás.
        </SectionHead>

        <ol
          ref={ref}
          className="tl-steps grid max-w-[620px] grid-cols-1 gap-[30px] min-[981px]:max-w-none min-[981px]:grid-cols-6 min-[981px]:gap-0"
        >
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="tl-step relative flex items-start gap-[18px] min-[981px]:block min-[981px]:px-2.5 min-[981px]:text-center"
              style={{ '--i': i } as CSSProperties}
            >
              <div className="shrink-0 min-[981px]:mb-[18px] min-[981px]:flex min-[981px]:justify-center">
                <span
                  className={`neu-num relative z-[1] inline-flex size-[42px] items-center justify-center rounded-full font-display text-lg leading-none font-semibold ${s.cls}`}
                >
                  {i + 1}
                </span>
              </div>
              <div className="pt-[9px] min-[981px]:pt-0">
                <h3 className="mb-2.5 text-lg min-[981px]:text-[17px]">{s.title}</h3>
                <p className="text-[14.5px] text-plum-muted min-[981px]:text-[13.5px]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
