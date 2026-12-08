import type { ReactNode } from 'react'
import { SectionHead } from './SectionHead'

const faqs: { id?: string; q: string; a: ReactNode }[] = [
  {
    q: '¿Necesito experiencia formal para postular?',
    a: (
      <p>
        No es obligatorio tener un cargo formal previo. Cuidar hermanos, sobrinos, primos o similares de forma informal
        también cuenta — en el paso a paso te preguntamos por tu experiencia real, no por un cargo en un CV.
      </p>
    ),
  },
  {
    q: '¿Es obligatorio el certificado de antecedentes?',
    a: (
      <p>
        Sí. Te pedimos el certificado de antecedentes y, además, la consulta de inhabilidades para trabajar con menores
        del Registro Civil, que muestra si estás habilitada para trabajar con niños. Te guiamos en el proceso durante la
        postulación.
      </p>
    ),
  },
  {
    id: 'faq-documentos',
    q: '¿Dónde saco el certificado de antecedentes y la consulta de inhabilidades?',
    a: (
      <>
        <p>Los dos se sacan en línea, en el Registro Civil:</p>
        <p>
          <strong>Certificado de antecedentes:</strong> entra a{' '}
          <a href="https://www.registrocivil.cl/principal/servicios-en-linea" target="_blank" rel="noopener">
            registrocivil.cl › Servicios en línea
          </a>
          , elige “Certificado de antecedentes para fines particulares” e ingresa con tu ClaveÚnica. En línea es gratis.
        </p>
        <p>
          <strong>Consulta de inhabilidades para trabajar con menores:</strong> entra al{' '}
          <a href="https://inhabilidades.srcei.cl/ConsInhab/consultaInhabilidad.do" target="_blank" rel="noopener">
            registro de inhabilidades del Registro Civil
          </a>{' '}
          y completa el formulario con tus nombres y tu RUT, como solicitante y como persona consultada. El sitio no
          entrega un certificado, solo indica si estás habilitada. Cuando subas tus documentos te explicamos cómo
          enviarnos el resultado.
        </p>
      </>
    ),
  },
  {
    q: '¿Qué es la Academia Crown y cuánto dura?',
    a: (
      <p>
        Es el curso gratuito que completas después de aprobar la verificación, el test situacional y la entrevista. Dura
        aproximadamente 11 horas, en formato online y a tu ritmo, y termina con tu graduación como Niñera Crown. Es un
        curso interno de Crown Babysitters, pensado para hacer más fácil tu trabajo con las familias: su certificado de
        participación acredita que completaste nuestra formación, pero no es un título ni una certificación oficial, así
        que no te habilita para trabajar en colegios, jardines infantiles ni otras instituciones.
      </p>
    ),
  },
  {
    q: '¿Tengo que pagar algo?',
    a: (
      <p>
        Postular no tiene costo: crear tu cuenta, subir tus documentos, el test y la entrevista son gratis. Si pasas la
        entrevista, te inscribes en la Academia Crown con un pago único de $44.400, que incluye la Academia y 12 meses en
        la app Crown sin costo adicional (un año en la app tiene un valor normal de $52.800). En la app activas tu perfil
        y postulas a los trabajos que publican las familias.
      </p>
    ),
  },
  {
    q: '¿Puedo trabajar part-time o solo algunos días?',
    a: (
      <p>
        Sí. Tú defines tu disponibilidad — días, horarios y si buscas algo full-time, part-time u ocasional — y solo te
        llegan servicios que calzan con eso.
      </p>
    ),
  },
  {
    q: '¿Qué pasa si no tengo curso de primeros auxilios?',
    a: (
      <p>
        No es excluyente para postular, pero es un curso muy valorado por las familias y por nuestro equipo de
        selección. Si no lo tienes, te recomendamos sacarlo — puede marcar la diferencia en tu proceso.
      </p>
    ),
  },
  {
    q: '¿Cuánto tiempo toma el proceso completo?',
    a: (
      <p>
        La postulación te toma unos 15 minutos si tienes tus documentos a mano. La revisión y verificación suele tardar
        unos días hábiles, y la certificación en la Academia Crown la completas a tu propio ritmo, dentro de un plazo de
        30 días.
      </p>
    ),
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative z-[1] pb-[100px]">
      <div className="wrap">
        <SectionHead eyebrow="Preguntas frecuentes" title="Antes de postular" />
        <div className="reveal max-w-[760px]">
          {faqs.map((f) => (
            <details key={f.q} id={f.id} className="faq-item border-b border-[var(--border)] py-[22px]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[17px] font-semibold">
                {f.q}
                <span className="faq-plus font-body text-[22px] font-normal transition-transform duration-200">+</span>
              </summary>
              <div className="mt-3.5 flex max-w-[640px] flex-col gap-3 text-[14.5px] leading-[1.65] text-plum-muted [&_p]:leading-[1.65]">
                {f.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
