// 全站輕量通知（Toast）：快速加入購物車、複製優惠碼等操作回饋。
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useToastStore = defineStore('toast', () => {
  const message = ref<string | null>(null)
  const kind = ref<'ok' | 'error'>('ok')
  let timer: ReturnType<typeof setTimeout> | null = null

  function show(text: string, type: 'ok' | 'error' = 'ok', durationMs = 2600): void {
    message.value = text
    kind.value = type
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      message.value = null
      timer = null
    }, durationMs)
  }

  function clear(): void {
    if (timer) clearTimeout(timer)
    timer = null
    message.value = null
  }

  return { message, kind, show, clear }
})
