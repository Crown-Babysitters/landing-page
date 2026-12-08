import { useFormContext, useWatch } from 'react-hook-form'
import { a11y } from './a11y'
import { Consent, Field, FieldError, Select, SubHead, TextArea, TextInput } from './fields'
import { ANIOS, EDADES, NECESIDADES, NINOS, TITULOS } from './options'
import type { ApplyForm } from './schema'

function ChipChecks({ name, options, error }: { name: 'edades' | 'necesidades'; options: string[]; error?: string }) {
  const { register } = useFormContext<ApplyForm>()
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <label key={o} className="chip-check">
          <input type="checkbox" value={o} className="peer sr-only" {...a11y(name, error)} {...register(name)} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  )
}

function Referencia({ i }: { i: 0 | 1 }) {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApplyForm>()
  const e = errors.refs?.[i]
  const id = (c: string) => `ref${i}-${c}`

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-cream-soft/60 p-5">
      <h4 className="mb-3.5 font-display text-[15px] font-semibold">Referencia {i + 1}</h4>
      <div className="grid gap-4 md:grid-cols-3">
        <Field id={id('nombre')} label="Nombre *" error={e?.nombre?.message}>
          <TextInput id={id('nombre')} autoComplete="off" error={e?.nombre?.message} {...register(`refs.${i}.nombre`)} />
        </Field>
        <Field id={id('relacion')} label="Relación contigo *" error={e?.relacion?.message}>
          <TextInput
            id={id('relacion')}
            placeholder="Ej: empleadora anterior"
            error={e?.relacion?.message}
            {...register(`refs.${i}.relacion`)}
          />
        </Field>
        <Field id={id('telefono')} label="Teléfono *" error={e?.telefono?.message}>
          <TextInput
            id={id('telefono')}
            type="tel"
            placeholder="+56 9 1234 5678"
            error={e?.telefono?.message}
            {...register(`refs.${i}.telefono`)}
          />
        </Field>
      </div>
    </div>
  )
}

export function StepExperiencia() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ApplyForm>()
  const necesidades = useWatch({ control, name: 'necesidades' })

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="anios" label="Años de experiencia *" error={errors.anios?.message}>
          <Select id="anios" placeholder="Selecciona" options={ANIOS} error={errors.anios?.message} {...register('anios')} />
        </Field>
        <Field id="ninos" label="Máximo de niños que has cuidado a la vez *" error={errors.ninos?.message}>
          <Select id="ninos" placeholder="Selecciona" options={NINOS} error={errors.ninos?.message} {...register('ninos')} />
        </Field>
      </div>

      <fieldset>
        <legend className="field-label">Edades con las que tienes experiencia *</legend>
        <ChipChecks name="edades" options={EDADES} error={errors.edades?.message} />
        <FieldError id="edades" message={errors.edades?.message} />
      </fieldset>

      <Field id="relato" label="Cuéntanos brevemente tu experiencia *" error={errors.relato?.message}>
        <TextArea
          id="relato"
          rows={4}
          placeholder="¿Dónde y con quién has cuidado niños? ¿Qué tareas hacías normalmente?"
          error={errors.relato?.message}
          {...register('relato')}
        />
      </Field>

      <Field id="destaca" label="Algo que te caracterice o que destaques de ti *" error={errors.destaca?.message}>
        <TextArea
          id="destaca"
          rows={3}
          placeholder="Por ejemplo: soy muy paciente, me encanta inventar juegos, hablo inglés…"
          error={errors.destaca?.message}
          {...register('destaca')}
        />
      </Field>

      <SubHead title="Tu formación" optional>
        Si tienes un título o una certificación, podrás postular a trabajos especializados. Te pediremos el certificado
        en el paso de documentos.
      </SubHead>

      <Field id="titulo" label="Si estás titulada, ¿cuál es tu título?">
        <Select
          id="titulo"
          placeholder="Selecciona tu título"
          options={TITULOS.map((t) => ({ value: t.id, label: t.nombre }))}
          {...register('titulo')}
        />
      </Field>

      <fieldset>
        <legend className="field-label">Experiencia con necesidades especiales</legend>
        <ChipChecks name="necesidades" options={NECESIDADES} />
        {necesidades.includes('Otra') && (
          <Field id="necOtra" label="¿Cuál?" error={errors.necOtra?.message} className="mt-4">
            <TextInput
              id="necOtra"
              maxLength={80}
              placeholder="Ej: parálisis cerebral, diabetes tipo 1…"
              error={errors.necOtra?.message}
              {...register('necOtra')}
            />
          </Field>
        )}
      </fieldset>

      <Consent id="certNE" {...register('certNE')}>
        Tengo un certificado (curso o diplomado) en necesidades especiales.
      </Consent>

      <SubHead title="Tus referencias">
        Dos personas que te hayan visto cuidar niños, idealmente familias o empleadores anteriores. Las llamaremos para
        confirmar tu experiencia.
      </SubHead>

      <Referencia i={0} />
      <Referencia i={1} />

      <Consent id="autoriza" error={errors.autoriza?.message} {...register('autoriza')}>
        Autorizo a Crown Babysitters a verificar mi identidad, mis antecedentes y mis referencias como parte del proceso
        de selección. *
      </Consent>
    </div>
  )
}
