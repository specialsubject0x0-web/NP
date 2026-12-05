// 全站雙語 Composable（預設繁體中文 zh-TW，不依賴 Pinia，獨立元件測試與完整 App 皆可直接運作）。
import { computed, ref } from 'vue'
import {
  categoryEnMap,
  categoryZhNotes,
  messages,
  productEnMap,
  type Locale,
  type MessageKey,
} from '@/locales/messages'

const STORAGE_KEY = 'shop-locale'

function readSavedLocale(): Locale {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') return 'zh-TW'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'en' ? 'en' : 'zh-TW'
  } catch {
    return 'zh-TW'
  }
}

const locale = ref<Locale>(readSavedLocale())
const isEn = computed(() => locale.value === 'en')

export function setLocale(next: Locale): void {
  locale.value = next
  if (typeof window !== 'undefined' && import.meta.env.MODE !== 'test') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // 忽略無儲存權限情境
    }
  }
}

export function toggleLocale(): void {
  setLocale(locale.value === 'zh-TW' ? 'en' : 'zh-TW')
}

export function useLocale() {
  function t(key: MessageKey, params?: Record<string, string | number>): string {
    let text: string = messages[locale.value][key]
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{${k}}`, String(v))
      }
    }
    return text
  }

  function productName(id: number, fallback: string): string {
    if (locale.value === 'en') return productEnMap[id]?.name ?? fallback
    return fallback
  }

  function productDesc(id: number, fallback: string): string {
    if (locale.value === 'en') return productEnMap[id]?.description ?? fallback
    return fallback
  }

  function categoryName(slug: string, fallback: string): string {
    if (locale.value === 'en') return categoryEnMap[slug]?.name ?? fallback
    return fallback
  }

  function categoryNote(slug: string): string {
    if (locale.value === 'en') return categoryEnMap[slug]?.note ?? 'Explore this category'
    return categoryZhNotes[slug] ?? '探索此分類商品'
  }

  return {
    locale,
    isEn,
    setLocale,
    toggle: toggleLocale,
    t,
    productName,
    productDesc,
    categoryName,
    categoryNote,
  }
}
