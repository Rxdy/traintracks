// Plafond d'un temps de résolution : 24 h, comme l'import de compte. Une partie laissée ouverte des semaines dépasserait
// le type integer de la base (environ 24,8 jours) et l'enregistrement serait refusé.
export const MAX_TIME_MS = 24 * 3600_000

export function elapsedMs(from: Date | string, now: Date): number {
  return Math.min(MAX_TIME_MS, Math.max(0, now.getTime() - new Date(from).getTime()))
}
