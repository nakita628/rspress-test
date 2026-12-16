/** 薪 1 本ぶんの情報 */
export interface Firewood {
  /** 樹種 */
  species: 'oak' | 'cedar' | 'birch'
  /** 重さ (kg) */
  weightKg: number
  /** 含水率 (0–1)。0.2 以下が乾燥薪の目安 */
  moisture: number
}

/**
 * 薪がよく燃える状態かどうかを判定する。
 *
 * @param wood - 判定する薪
 * @returns 含水率が 20% 以下なら `true`
 * @example
 * ```ts
 * isDry({ species: 'oak', weightKg: 1.2, moisture: 0.15 }) // true
 * ```
 */
export function isDry(wood: Firewood): boolean {
  return wood.moisture <= 0.2
}

/**
 * 焚き火が続くおおよその時間を見積もる。
 *
 * @param woods - くべる薪
 * @param kgPerHour - 1 時間あたりに燃える量 (kg)
 * @returns 燃焼時間 (時間)
 */
export function estimateBurnHours(woods: Firewood[], kgPerHour = 2): number {
  const dryWeight = woods.reduce((sum, w) => sum + w.weightKg * (1 - w.moisture), 0)
  return dryWeight / kgPerHour
}
