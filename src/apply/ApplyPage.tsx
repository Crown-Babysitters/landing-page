import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Logo } from '../components/Logo'
import { applySchema, defaultValues, STEP_FIELDS, type ApplyForm } from './schema'
import { StepCuenta } from './StepCuenta'
import { StepDocumentos } from './StepDocumentos'
import { StepExperiencia } from './StepExperiencia'

const STEPS = [
  { label: 'Tu cuenta', title: 'Crea tu cuenta', sub: 'Tus datos de contacto para seguir tu postulación.' },
  {
    label: 'Tu experiencia',
    title: 'Tu experiencia con niños',
    sub: 'Esto reemplaza al CV. También cuenta la experiencia informal, como cuidar hermanos, sobrinos, primos o similares.',
  },
  {
    label: 'Tus documentos',
    title: 'Tus documentos',
    sub: 'Sube cada documento. Cuando estén todos, envía tu postulación y empezamos a revisarla.',
  },
]

const NEXT_STEPS = [
  ['Verificación', 'Revisamos tus documentos y llamamos a tus referencias.'],
  ['Test situacional', 'Te enviamos situaciones reales del cuidado de niños para conocer tu forma de trabajar.'],
  ['Entrevista', 'Una videollamada para conocernos y resolver tus dudas.'],
  ['Academia Crown', '11 horas online, a tu ritmo, y te gradúas como Niñera Crown.'],
]

/* El borrador (sin archivos) se guarda en este navegador para que la postulante pueda seguir después. */
const DRAFT_KEY = 'crown-postulacion-borrador'

type Draft = { step: number; values: Omit<ApplyForm, 'docs'> }

function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? (JSON.parse(raw) as Draft) : null
  } catch {
    return null
  }
}
function saveDraft(d: Draft) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(d))
  } catch {
    /* sin almacenamiento disponible: no pasa nada */
  }
}
function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* ignore */
  }
}

export function ApplyPage() {
  const [draft] = useState(loadDraft)
  const [step, setStep] = useState(() => Math.min(draft?.step ?? 0, STEPS.length - 1))
  const [sent, setSent] = useState<string | null>(null)

  const methods = useForm<ApplyForm>({
    resolver: zodResolver(applySchema),
    defaultValues: { ...defaultValues, ...draft?.values, docs: {} },
    mode: 'onTouched',
  })
  const { handleSubmit, trigger, subscribe, formState } = methods

  // Guarda el avance mientras escribe
  useEffect(() => {
    if (sent !== null) return
    return subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        const { docs: _docs, ...rest } = values
        saveDraft({ step, values: rest })
      },
    })
  }, [subscribe, step, sent])

  useEffect(() => {
    if (sent !== null) return
    const { docs: _docs, ...rest } = methods.getValues()
    saveDraft({ step, values: rest })
  }, [step, methods, sent])

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function next() {
    const ok = await trigger(STEP_FIELDS[step], { shouldFocus: true })
    if (!ok) return
    setStep((s) => s + 1)
    scrollTop()
  }

  function back() {
    setStep((s) => s - 1)
    scrollTop()
  }

  async function onSubmit(data: ApplyForm) {
    // TODO: enviar la postulación al backend (datos + archivos), por ejemplo con FormData:
    // const body = new FormData(); body.append('datos', JSON.stringify({...data, docs: undefined}));
    // Object.entries(data.docs).forEach(([k, f]) => f?.[0] && body.append(k, f[0]));
    // await fetch('/api/postulaciones', { method: 'POST', body })
    await new Promise((r) => setTimeout(r, 600))
    setSent(data.nombre.trim())
    clearDraft()
    scrollTop()
  }

  const isLast = step === STEPS.length - 1
  const s = STEPS[step]

  return (
    <div className="relative z-[1] min-h-screen">
      <header className="border-b border-[var(--border)] bg-cream-soft/90 py-3 backdrop-blur-md">
        <div className="wrap flex items-center justify-between gap-4">
          <Logo className="text-plum max-[380px]:text-base" />
          <a href="#" className="text-sm font-semibold underline-offset-4 hover:underline">
            ← Volver al inicio
          </a>
        </div>
      </header>

      <main className="wrap pt-12 pb-24">
        {sent !== null ? (
          <Success nombre={sent} />
        ) : (
          <>
            <div className="mx-auto mb-10 max-w-[560px] text-center">
              <p className="eyebrow justify-center">Postulación</p>
              <h1 className="mt-4 text-[clamp(30px,4.5vw,44px)] leading-[1.2] font-normal">
                Tu camino para ser parte de <em className="font-semibold text-gold-logo">Crown Babysitters</em> comienza{' '}
                <span className="gv">aquí</span>
              </h1>
              <p className="mt-4 text-[15px] text-plum-muted">
                Postular es gratis y te toma unos 15 minutos. Tu avance se guarda solo en este dispositivo.
              </p>
            </div>

            <FormProvider {...methods}>
              <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="mx-auto max-w-[820px] rounded-[28px] border border-[var(--border)] bg-white px-6 py-9 shadow-soft sm:px-12 sm:py-12"
              >
                <Progress step={step} />

                <header className="mb-7">
                  <p className="eyebrow">
                    Paso {step + 1} de {STEPS.length} · {s.label}
                  </p>
                  <h2 className="mt-3 text-[clamp(24px,3vw,30px)]">{s.title}</h2>
                  <p className="mt-2 text-sm text-plum-muted">{s.sub}</p>
                </header>

                {step === 0 && <StepCuenta />}
                {step === 1 && <StepExperiencia />}
                {step === 2 && <StepDocumentos />}

                <div className="mt-9 flex items-center justify-between gap-3">
                  {step > 0 ? (
                    <button type="button" onClick={back} className="btn btn-soft">
                      ← Anterior
                    </button>
                  ) : (
                    <span />
                  )}
                  <span className="hidden text-xs font-semibold tracking-[.12em] text-plum-muted uppercase sm:block">
                    Paso {step + 1} de {STEPS.length}
                  </span>
                  {isLast ? (
                    <button type="submit" disabled={formState.isSubmitting} className="btn btn-primary disabled:opacity-60">
                      {formState.isSubmitting ? 'Enviando…' : 'Enviar postulación'}
                    </button>
                  ) : (
                    <button type="button" onClick={next} className="btn btn-primary">
                      Siguiente →
                    </button>
                  )}
                </div>
              </form>
            </FormProvider>
          </>
        )}
      </main>
    </div>
  )
}

function Progress({ step }: { step: number }) {
  return (
    <ol className="relative mb-10 flex items-start justify-between" aria-label="Tu avance">
      <span aria-hidden className="absolute top-4 right-[16.66%] left-[16.66%] h-0.5 bg-[var(--border)]" />
      {STEPS.map((st, i) => {
        const state = i < step ? 'done' : i === step ? 'current' : 'todo'
        return (
          <li key={st.label} className="relative z-[1] flex flex-1 flex-col items-center gap-2" aria-current={state === 'current' ? 'step' : undefined}>
            <span
              className={`flex size-8 items-center justify-center rounded-full border-2 text-[13px] font-bold transition-all ${
                state === 'done'
                  ? 'border-lavender bg-lavender text-plum'
                  : state === 'current'
                    ? 'border-plum bg-plum text-cream-soft shadow-[0_0_0_5px_rgba(70,60,84,.12)]'
                    : 'border-[var(--border)] bg-cream-soft text-plum-muted'
              }`}
            >
              {state === 'done' ? '✓' : i + 1}
            </span>
            <span className={`text-center text-[11.5px] leading-tight ${state === 'current' ? 'font-semibold' : 'text-plum-muted'}`}>
              {st.label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Success({ nombre }: { nombre: string }) {
  return (
    <div className="mx-auto max-w-[640px] rounded-[28px] border border-[var(--border)] bg-white px-6 py-12 text-center shadow-soft sm:px-12">
      <div className="mx-auto mb-6 flex size-[76px] items-center justify-center rounded-full bg-linear-180 from-pink-bright to-pink-soft text-[32px]">
        👑
      </div>
      <h1 className="text-[clamp(28px,4vw,36px)]">¡Postulación enviada, {nombre}!</h1>
      <p className="mx-auto mt-3 max-w-[440px] text-[15px] text-plum-muted">
        Ya empezamos a revisar tus documentos y a llamar a tus referencias. Te avisaremos por correo cómo sigue tu
        proceso. Esto suele tardar unos días hábiles.
      </p>
      <ol className="mx-auto my-8 grid max-w-[420px] gap-3.5 text-left">
        {NEXT_STEPS.map(([t, d], i) => (
          <li key={t} className="flex items-start gap-3 text-[13.5px] text-plum-muted">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-lavender-pale text-xs font-bold text-plum">
              {i + 1}
            </span>
            <span>
              <strong className="text-plum">{t}:</strong> {d}
            </span>
          </li>
        ))}
      </ol>
      <a href="#" className="btn btn-soft">
        Volver al inicio
      </a>
    </div>
  )
}
