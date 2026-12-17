import enUS from 'src/i18n/en-US'

type TextualMomentsMessages = typeof enUS.textualMoments
export type TextualMomentsKey = keyof TextualMomentsMessages

/**
 * Lightweight translation helper backed by `src/i18n/en-US/index.ts`.
 * Avoids requiring the `i18n` boot file to be enabled in `quasar.config.ts`.
 */
export function useTextualMomentsI18n () {
  const dict = enUS.textualMoments

  function t (key: TextualMomentsKey, params?: Record<string, string | number>): string {
    let text: string = dict[key]
    if (params) {
      for (const [paramKey, value] of Object.entries(params)) {
        text = text.replace(`{${paramKey}}`, String(value))
      }
    }
    return text
  }

  return { t }
}
