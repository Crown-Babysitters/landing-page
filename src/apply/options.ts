export const COMUNAS = ['Vitacura', 'Las Condes', 'Providencia', 'Lo Barnechea', 'La Reina', 'Ñuñoa', 'Otra']

export const ANIOS = [
  'No tengo experiencia o muy poca',
  'Menos de 1 año',
  '1 a 3 años',
  '3 a 5 años',
  '5 a 10 años',
  'Más de 10 años',
]

export const NINOS = ['1 niño', '2 niños', '3 o más niños']

export const EDADES = [
  'Recién nacidos (0-3 meses)',
  'Bebés pequeños (3-6 meses)',
  'Bebés (6-12 meses)',
  'Primeros pasos (1-2 años)',
  'Niños pequeños (2-3 años)',
  'Preescolares (4-5 años)',
  'Escolares (6-12 años)',
]

export const NECESIDADES = ['TEA', 'Síndrome de Down', 'TDAH', 'Alergias alimentarias', 'Otra']

export const TITULOS = [
  { id: 'enfermeria', nombre: 'Enfermería' },
  { id: 'tens', nombre: 'Técnico en enfermería (TENS)' },
  { id: 'educadora', nombre: 'Educación de párvulos' },
  { id: 'tecparvulos', nombre: 'Técnico en Educación Parvularia (o Asistente de Párvulos)' },
  { id: 'pedagogia', nombre: 'Pedagogía' },
  { id: 'asistaula', nombre: 'Técnico Asistente de Aula (o Técnico en Educación Básica)' },
  { id: 'tecespecial', nombre: 'Técnico en Educación Especial (o Diferencial)' },
]

export type DocId = 'cedula' | 'antecedentes' | 'inhabilidades' | 'estudios' | 'titulo' | 'certNE'

export type DocDef = {
  id: DocId
  nombre: string
  detalle: string
  link?: { href: string; label: string }
}

export const DOCS_BASE: DocDef[] = [
  { id: 'cedula', nombre: 'Cédula de identidad (ambos lados)', detalle: 'Foto o escaneo por ambos lados.' },
  {
    id: 'antecedentes',
    nombre: 'Certificado de antecedentes',
    detalle: 'Emitido hace menos de 30 días.',
    link: { href: 'https://www.registrocivil.cl/principal/servicios-en-linea', label: 'Sácalo gratis en registrocivil.cl ↗' },
  },
  {
    id: 'inhabilidades',
    nombre: 'Consulta de inhabilidades para trabajar con menores',
    detalle:
      'El Registro Civil no entrega un certificado: haz la consulta en línea con tu nombre y RUT (como solicitante y como persona consultada) y sube un pantallazo del resultado.',
    link: { href: 'https://inhabilidades.srcei.cl/ConsInhab/consultaInhabilidad.do', label: 'Hacer la consulta ↗' },
  },
  {
    id: 'estudios',
    nombre: 'Certificado de alumno regular o título',
    detalle:
      'De una universidad o instituto. Si ya te titulaste, sube tu certificado de título. Si no estás estudiando ni tienes un título, sube tu certificado de 4° medio (licencia de enseñanza media).',
  },
]

export function docsFor(titulo: string, certNE: boolean): DocDef[] {
  const list = [...DOCS_BASE]
  const t = TITULOS.find((x) => x.id === titulo)
  if (t)
    list.push({
      id: 'titulo',
      nombre: `Certificado de título: ${t.nombre}`,
      detalle:
        'Con tu título podrás postular a trabajos especializados. Puede ser el mismo archivo que subiste como certificado de estudios.',
    })
  if (certNE)
    list.push({
      id: 'certNE',
      nombre: 'Certificado en necesidades especiales',
      detalle:
        'Curso o diplomado en TEA, síndrome de Down, TDAH u otra área. Si tienes más de uno, súbelos juntos en un solo PDF.',
    })
  return list
}
