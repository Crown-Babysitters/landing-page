/** Props de accesibilidad para un control con posible error. */
export function a11y(id: string, message?: string) {
  return message ? { 'aria-invalid': true as const, 'aria-describedby': `${id}-err` } : {}
}
