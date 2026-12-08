import { Logo } from './Logo'

const comunas = ['Vitacura', 'Las Condes', 'Providencia', 'Lo Barnechea', 'La Reina', 'Ñuñoa']

function openDocsFaq() {
  const det = document.getElementById('faq-documentos') as HTMLDetailsElement | null
  if (det) det.open = true
}

const linkCls = 'mb-[11px] block text-[13.5px] text-[rgba(253,241,226,.78)] transition-colors hover:text-white'

export function Footer() {
  return (
    <footer className="relative z-[1] bg-plum pt-[70px] pb-10 text-[#FDF1E2]">
      <div className="wrap">
        <div className="mb-[50px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <Logo className="text-[#FDF1E2]" />
            <p className="mt-3.5 max-w-[230px] text-[13.5px] leading-[1.6] text-[rgba(253,241,226,.78)]">
              Conectamos familias y niñeras en Santiago con identidad verificada, reseñas reales y pagos seguros.
            </p>
            <div className="mt-[18px] flex gap-3">
              {['f', 'in', 'ig'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex size-[34px] items-center justify-center rounded-full border border-white/20 bg-white/8 text-sm"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-[12.5px] tracking-[.08em] text-pink-bright uppercase">Postular</h4>
            <a href="#postular" className={linkCls}>Comenzar postulación</a>
            <a href="#beneficios" className={linkCls}>Cómo funciona</a>
            <a href="#faq" className={linkCls}>Preguntas frecuentes</a>
          </div>

          <div>
            <h4 className="mb-4 text-[12.5px] tracking-[.08em] text-pink-bright uppercase">Ayuda &amp; legal</h4>
            <a href="#faq-documentos" onClick={openDocsFaq} className={linkCls}>Cómo sacar tus documentos</a>
            <a href="#" className={linkCls}>Términos de uso</a>
            <a href="#" className={linkCls}>Privacidad</a>
            <a href="#" className={linkCls}>Aviso legal</a>
          </div>

          <div>
            <h4 className="mb-4 text-[12.5px] tracking-[.08em] text-pink-bright uppercase">Trabaja en</h4>
            {comunas.map((c) => (
              <a key={c} href="#" className={linkCls}>{c}</a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/14 pt-7 text-[12.5px] text-[rgba(253,241,226,.7)]">
          <span>© 2026 Crown Babysitters. Todos los derechos reservados.</span>
          <span>Santiago, Chile — contacto@crownbabysitters.com</span>
        </div>
      </div>
    </footer>
  )
}
