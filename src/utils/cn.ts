/**
 * Tiny className combiner — joins truthy class fragments with a space.
 * Avoids an extra dependency for the project's modest conditional-class needs.
 */
export type ClassValue = string | number | false | null | undefined

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}
