import type { ReactNode } from 'react'

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="reveal mb-14 max-w-[640px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-[clamp(30px,3.6vw,42px)]">{title}</h2>
      {children && <p className="mt-3.5 text-base text-plum-muted">{children}</p>}
    </div>
  )
}
