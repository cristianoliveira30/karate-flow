// No runtime imports, so node --test can load it (points.test.ts).
export type Tipo = 'tsuki' | 'uchi' | 'keri' | 'uke' | 'sabaki' | 'nage' | 'kumi';
export type Alvo = 'jodan' | 'chudan' | 'gedan';

/**
 * WKF Kumite Competition Rules 2026, article 8.
 * WKF kumite value of a clean hit: yuko 1 (hand technique), waza-ari 2 (chudan kick), ippon 3 (jodan kick,
 * or a hand technique on an opponent who is down). 0 = doesn't score there.
 */
export function wkfPoints(tipo: Tipo, alvo: Alvo | undefined, de: string, wkf: boolean): 0 | 1 | 2 | 3 {
  if (!wkf || !alvo || alvo === 'gedan') return 0;
  if (tipo !== 'tsuki' && tipo !== 'uchi' && tipo !== 'keri') return 0;
  if (tipo !== 'keri') return de.startsWith('caido/') ? 3 : 1;
  return alvo === 'jodan' ? 3 : 2;
}

/** Elbow and knee strikes: forbidden in WKF, so they may never score (validate.ts enforces it). */
export const isJoint = (id: string) => id === 'hiji-ate' || id === 'hiza-geri';

/** Knockdown (Kyokushin): hands and elbows to the head are a foul; everything else may knock down. */
export const legalInKnockdown = (tipo: Tipo, alvo: Alvo | undefined) => !(alvo === 'jodan' && (tipo === 'tsuki' || tipo === 'uchi'));
