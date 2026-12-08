/**
 * Lightweight, zero-side-effect i18n helper for the generic diachronic views.
 *
 * Reads directly from μPMT's `src/i18n/en-US/index.ts` catalog and performs
 * dot-path resolution with `{placeholder}` interpolation without requiring
 * changes to `quasar.config.ts` or `src/boot/i18n.ts`.
 */

import enUS from 'src/i18n/en-US'

type MessageTree = Record<string, unknown>

/**
 * Resolve a dot-separated translation key against the `en-US` message tree.
 */
function resolveMessage (key: string, tree: MessageTree): string | null {
  const parts = key.split('.')
  let current: unknown = tree
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as MessageTree)) {
      current = (current as MessageTree)[part]
    } else {
      return null
    }
  }
  return typeof current === 'string' ? current : null
}

/**
 * Translate a key from `src/i18n/en-US/index.ts` and interpolate `{param}` tokens.
 */
export function useDiachronicI18n () {
  function t (key: string, params?: Record<string, string | number>): string {
    const template = resolveMessage(key, enUS as unknown as MessageTree)
    if (template === null) return key
    if (!params) return template
    return template.replace(/\{(\w+)\}/g, (match, token: string) => {
      if (Object.prototype.hasOwnProperty.call(params, token)) {
        return String(params[token])
      }
      return match
    })
  }

  return { t }
}
