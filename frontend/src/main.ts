// 前端程式進入點：建立 Vue 應用程式，掛上路由與狀態管理。
// Mock 模式（npm run dev:mock）會啟動 MSW 假後端；
// 切換回真實後端模式（npm run dev）時，會自動解除先前殘留的 mockServiceWorker，避免攔截真實資料庫 API。
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { siteConfig } from './config/site.config'
import { createAppRouter } from './router'
import './theme/tokens.css'
import './theme/base.css'

async function unregisterMockWorker(): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return
  const registrations = await navigator.serviceWorker.getRegistrations().catch(() => [])
  await Promise.all(
    registrations.filter((r) => r.active?.scriptURL.includes('mockServiceWorker')).map((r) => r.unregister()),
  )
}

async function start(): Promise<void> {
  if (import.meta.env.MODE === 'mock') {
    const { startMockWorker } = await import('./mocks/browser')
    await startMockWorker()
  } else {
    await unregisterMockWorker()
  }
  document.title = siteConfig.shopName
  createApp(App).use(createPinia()).use(createAppRouter()).mount('#app')
}

void start()
