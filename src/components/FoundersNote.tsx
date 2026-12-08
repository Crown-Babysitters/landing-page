export function FoundersNote() {
  return (
    <section className="relative z-[1] pb-[100px]">
      <div className="wrap">
        <figure className="reveal mx-auto max-w-[680px] rounded-[28px] border border-[var(--border)] bg-white px-[26px] py-10 text-center shadow-soft sm:px-12 sm:py-14">
          <div aria-hidden className="-mb-2 font-display text-[60px] leading-none text-plum opacity-55">
            "
          </div>
          <blockquote className="mb-[26px] font-display text-[17px] leading-[1.55] italic sm:text-[19px]">
            Fui niñera por más de 10 años. Sé lo que es que no te tomen en serio como profesional, y también lo difícil
            que es para una familia confiar en alguien nuevo. Crown Babysitters nace para que a las niñeras se les pague
            justo, se les valore, y trabajen con la tranquilidad de estar respaldadas.
          </blockquote>
          <figcaption className="flex items-center justify-center gap-3.5 text-left">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-135 from-lavender to-plum font-display text-sm font-semibold text-cream-soft">
              MS
            </div>
            <div>
              <div className="text-sm font-semibold">Macarena Soto</div>
              <div className="text-[12.5px] text-plum-muted">
                Fundadora de Crown Babysitters · Ex-niñera, +10 años de experiencia
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
