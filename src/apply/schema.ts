import { z } from 'zod'
import { docsFor, type DocId } from './options'

const MAX_FILE_MB = 10
const FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png']

function edad(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const hoy = new Date()
  let e = hoy.getFullYear() - y
  if (hoy.getMonth() + 1 < m || (hoy.getMonth() + 1 === m && hoy.getDate() < d)) e--
  return e
}

const digitos = (s: string) => s.replace(/\D/g, '')

const referencia = z.object({
  nombre: z.string().trim().min(1, 'Escribe el nombre.'),
  relacion: z.string().trim().min(1, 'Cuéntanos qué relación tiene contigo.'),
  telefono: z.string().refine((v) => digitos(v).length >= 8, 'Escribe un teléfono de al menos 8 dígitos.'),
})

const fileField = z.custom<FileList | undefined>().optional()

export const applySchema = z
  .object({
    // Paso 1 · Tu cuenta
    nombre: z.string().trim().min(1, 'Escribe tu nombre.'),
    apellido: z.string().trim().min(1, 'Escribe tu apellido.'),
    nacimiento: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Escribe tu fecha de nacimiento.')
      .refine((v) => edad(v) >= 18, 'Para postular a Crown Babysitters debes ser mayor de 18 años.')
      .refine((v) => edad(v) <= 90, 'Revisa la fecha: parece que hay un error.'),
    email: z.email('Escribe un correo válido.'),
    telefono: z.string().refine((v) => digitos(v).length >= 8, 'Escribe un teléfono de al menos 8 dígitos.'),
    comuna: z.string().min(1, 'Elige la comuna donde vives.'),
    terminos: z.boolean().refine((v) => v, 'Para continuar, acepta el tratamiento de tus datos.'),

    // Paso 2 · Tu experiencia
    anios: z.string().min(1, 'Elige tus años de experiencia.'),
    ninos: z.string().min(1, 'Elige cuántos niños has cuidado a la vez.'),
    edades: z.array(z.string()).min(1, 'Elige al menos una edad.'),
    relato: z.string().trim().min(30, 'Cuéntanos un poco más: dónde, con quién y qué hacías.'),
    destaca: z.string().trim().min(10, 'Cuéntanos algo que te caracterice, aunque sea en una frase.'),
    titulo: z.string(),
    necesidades: z.array(z.string()),
    necOtra: z.string(),
    certNE: z.boolean(),
    refs: z.tuple([referencia, referencia]),
    autoriza: z.boolean().refine((v) => v, 'Para continuar, autoriza la verificación.'),

    // Paso 3 · Documentos
    docs: z.object({
      cedula: fileField,
      antecedentes: fileField,
      inhabilidades: fileField,
      estudios: fileField,
      titulo: fileField,
      certNE: fileField,
    }),
  })
  .superRefine((v, ctx) => {
    if (v.necesidades.includes('Otra') && !v.necOtra.trim()) {
      ctx.addIssue({ code: 'custom', path: ['necOtra'], message: 'Cuéntanos cuál.' })
    }
    for (const d of docsFor(v.titulo, v.certNE)) {
      const file = v.docs[d.id]?.[0]
      const path = ['docs', d.id]
      if (!file) ctx.addIssue({ code: 'custom', path, message: 'Sube este documento.' })
      else if (!FILE_TYPES.includes(file.type))
        ctx.addIssue({ code: 'custom', path, message: 'El archivo debe ser JPG, PNG o PDF.' })
      else if (file.size > MAX_FILE_MB * 1024 * 1024)
        ctx.addIssue({ code: 'custom', path, message: `El archivo pesa más de ${MAX_FILE_MB} MB.` })
    }
  })

export type ApplyForm = z.infer<typeof applySchema>

export const defaultValues: ApplyForm = {
  nombre: '',
  apellido: '',
  nacimiento: '',
  email: '',
  telefono: '',
  comuna: '',
  terminos: false,
  anios: '',
  ninos: '',
  edades: [],
  relato: '',
  destaca: '',
  titulo: '',
  necesidades: [],
  necOtra: '',
  certNE: false,
  refs: [
    { nombre: '', relacion: '', telefono: '' },
    { nombre: '', relacion: '', telefono: '' },
  ],
  autoriza: false,
  docs: {},
}

/** Campos que se validan antes de avanzar en cada paso. */
export const STEP_FIELDS = [
  ['nombre', 'apellido', 'nacimiento', 'email', 'telefono', 'comuna', 'terminos'],
  ['anios', 'ninos', 'edades', 'relato', 'destaca', 'necOtra', 'refs', 'autoriza'],
  ['docs'],
] as const satisfies readonly (readonly (keyof ApplyForm)[])[]

export const DOC_IDS: DocId[] = ['cedula', 'antecedentes', 'inhabilidades', 'estudios', 'titulo', 'certNE']

/** Fecha máxima de nacimiento para tener 18 años hoy (para el atributo max del input). */
export function hace18() {
  const d = new Date()
  d.setFullYear(d.getFullYear() - 18)
  return d.toISOString().slice(0, 10)
}
