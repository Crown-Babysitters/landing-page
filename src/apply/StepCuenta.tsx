import { useFormContext } from 'react-hook-form'
import { Consent, Field, Select, TextInput } from './fields'
import { COMUNAS } from './options'
import { hace18, type ApplyForm } from './schema'

export function StepCuenta() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApplyForm>()

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="nombre" label="Nombre *" error={errors.nombre?.message}>
          <TextInput id="nombre" autoComplete="given-name" error={errors.nombre?.message} {...register('nombre')} />
        </Field>
        <Field id="apellido" label="Apellido *" error={errors.apellido?.message}>
          <TextInput id="apellido" autoComplete="family-name" error={errors.apellido?.message} {...register('apellido')} />
        </Field>
      </div>

      <Field id="nacimiento" label="Fecha de nacimiento * (debes ser mayor de 18 años)" error={errors.nacimiento?.message}>
        <TextInput
          id="nacimiento"
          type="date"
          min="1930-01-01"
          max={hace18()}
          autoComplete="bday"
          error={errors.nacimiento?.message}
          {...register('nacimiento')}
        />
      </Field>

      <Field id="email" label="Correo electrónico *" error={errors.email?.message}>
        <TextInput id="email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="telefono" label="Teléfono *" error={errors.telefono?.message}>
          <TextInput
            id="telefono"
            type="tel"
            autoComplete="tel"
            placeholder="+56 9 1234 5678"
            error={errors.telefono?.message}
            {...register('telefono')}
          />
        </Field>
        <Field id="comuna" label="Comuna donde vives *" error={errors.comuna?.message}>
          <Select
            id="comuna"
            placeholder="Selecciona una comuna"
            options={COMUNAS}
            error={errors.comuna?.message}
            {...register('comuna')}
          />
        </Field>
      </div>

      <Consent id="terminos" error={errors.terminos?.message} {...register('terminos')}>
        Acepto el tratamiento de mis datos personales conforme a la Política de Privacidad de Crown Babysitters.
        Entiendo que mis documentos se usarán solo para evaluar mi postulación. *
      </Consent>
    </div>
  )
}
