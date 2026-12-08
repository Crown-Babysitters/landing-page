import { useFormContext, useWatch } from 'react-hook-form'
import { a11y } from './a11y'
import { FieldError } from './fields'
import { docsFor, type DocDef } from './options'
import type { ApplyForm } from './schema'

function DocRow({ doc }: { doc: DocDef }) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ApplyForm>()
  const files = useWatch({ control, name: `docs.${doc.id}` })
  const file = files?.[0]
  const error = errors.docs?.[doc.id]?.message
  const id = `doc-${doc.id}`

  return (
    <li className="grid gap-3">
      <div>
        <p className="text-[14.5px] font-semibold">{doc.nombre} *</p>
        <p className="mt-1 text-[13px] leading-normal text-plum-muted">
          {doc.detalle}{' '}
          {doc.link && (
            <a href={doc.link.href} target="_blank" rel="noopener" className="font-semibold text-plum underline underline-offset-[3px]">
              {doc.link.label}
            </a>
          )}
        </p>
      </div>
      <label htmlFor={id} className={`upload-box ${file ? 'has-file' : ''} ${error ? 'is-bad' : ''}`}>
        <input
          id={id}
          type="file"
          className="sr-only"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          {...a11y(id, error)}
          {...register(`docs.${doc.id}`)}
        />
        <span aria-hidden className="text-[22px]">
          {file ? '📎' : '📄'}
        </span>
        <span className="text-[13.5px] font-semibold">{file ? file.name : 'Subir archivo'}</span>
        <span className="text-xs text-plum-muted">{file ? 'Toca para reemplazarlo' : 'JPG, PNG o PDF de hasta 10 MB'}</span>
      </label>
      <FieldError id={id} message={error} />
    </li>
  )
}

export function StepDocumentos() {
  const { control } = useFormContext<ApplyForm>()
  const [titulo, certNE] = useWatch({ control, name: ['titulo', 'certNE'] })

  return (
    <div className="grid gap-6">
      <div className="flex gap-2.5 rounded-xl border border-lavender bg-lavender-pale px-4 py-3.5 text-[13px] leading-[1.55] text-plum-muted">
        <span aria-hidden>🔒</span>
        <p>
          <strong className="text-plum">Tus documentos están seguros.</strong> Solo los usamos para evaluar tu
          postulación. Si algo tiene un problema, te diremos qué y por qué.
        </p>
      </div>
      <ul className="grid gap-7">
        {docsFor(titulo, certNE).map((d) => (
          <DocRow key={d.id} doc={d} />
        ))}
      </ul>
    </div>
  )
}
