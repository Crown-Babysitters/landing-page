export function ApplyCta() {
  return (
    <section id="postula" className="relative z-[1] pt-[clamp(28px,5vw,56px)] pb-[clamp(48px,7vw,88px)]">
      <div className="wrap flex justify-center">
        <div className="cierre relative mx-auto grid w-full max-w-[880px] justify-items-center gap-3.5 overflow-hidden rounded-[28px] bg-lavender px-[clamp(22px,5vw,56px)] py-[clamp(40px,6vw,64px)] text-center">
          <h2 className="relative text-[clamp(30px,4vw,44px)] leading-[1.1] text-balance">
            ¿Lista para ser parte de <span className="gv">Crown</span>?
          </h2>
          <p className="relative mb-2.5 text-[16.5px]">
            Postular es gratis y, si quedas, te formamos en la Academia Crown antes de tu primer trabajo.
          </p>
          <a href="#postular" className="btn btn-primary relative px-[34px] py-4 text-base">
            Postula aquí
          </a>
        </div>
      </div>
    </section>
  )
}
