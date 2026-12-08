import { useState } from 'react'

const shareText = 'Mira Crown Babysitters: postula como niñera con horarios flexibles y tarifas justas 👑'

export function ShareFab() {
  const [toast, setToast] = useState<string | null>(null)

  async function share() {
    const url = window.location.href.split('#')[0]
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Crown Babysitters', text: shareText, url })
        return
      }
      await navigator.clipboard.writeText(`${shareText} ${url}`)
      setToast('Enlace copiado. ¡Pégaselo a tu amiga!')
    } catch (err) {
      if ((err as DOMException)?.name === 'AbortError') return
      setToast('No pudimos compartir el enlace')
    }
    window.setTimeout(() => setToast(null), 2600)
  }

  return (
    <>
      <button
        type="button"
        onClick={share}
        aria-label="Envíaselo a una amiga"
        className="group fixed right-[calc(18px+env(safe-area-inset-right,0px))] bottom-[calc(18px+env(safe-area-inset-bottom,0px))] z-[55] grid size-[50px] cursor-pointer place-items-center rounded-full bg-plum text-white shadow-[6px_6px_16px_rgba(70,60,84,.28),-4px_-4px_12px_rgba(255,255,255,.75),inset_1px_1px_1px_rgba(255,255,255,.22)] transition-transform hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-0.5 mr-0.5">
          <path d="M21.5 2.5 2.5 10l7.2 2.8L12.5 20z" />
          <path d="m21.5 2.5-11.8 10.3" />
        </svg>
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-[calc(100%+10px)] -translate-y-1/2 rounded-full bg-plum px-3 py-[7px] text-[13px] font-semibold whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:hidden"
        >
          Envíaselo a una amiga
        </span>
      </button>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-[84px] left-1/2 z-[60] -translate-x-1/2 rounded-full bg-plum px-4 py-2.5 text-sm font-medium text-white shadow-soft transition-opacity ${
          toast ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {toast}
      </div>
    </>
  )
}
