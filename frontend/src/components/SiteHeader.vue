<!--
  頁首：上方活動公告條＋置頂導覽列（店名、搜尋框、導覽連結、購物車數量、語言切換、登入狀態）。
-->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { siteConfig } from '@/config/site.config'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()
const { locale, toggle, t } = useLocale()
const keyword = ref('')

// 登入後自動讀取購物車，讓「購物車 (N)」顯示正確數量
watch(
  () => auth.isLoggedIn,
  (loggedIn) => {
    if (loggedIn) void cartStore.refresh().catch(() => undefined)
    else cartStore.clear()
  },
  { immediate: true },
)

function search(): void {
  void router.push({ name: 'products', query: keyword.value ? { q: keyword.value } : {} })
}

async function logout(): Promise<void> {
  await auth.logout()
  void router.push({ name: 'home' })
}
</script>

<template>
  <header class="header">
    <div class="announce">
      <div class="announce-inner">
        <span>{{ t('announceShipping') }}</span>
        <span class="dot" aria-hidden="true">·</span>
        <span>{{ t('announceWelcome') }}</span>
        <span class="dot" aria-hidden="true">·</span>
        <span>{{ t('announceSave') }}</span>
      </div>
    </div>

    <div class="inner">
      <RouterLink to="/" class="brand">
        <span class="brand-name">{{ t('shopName') }}</span>
        <span class="brand-tagline">{{ t('tagline') }}</span>
      </RouterLink>

      <form class="search" role="search" @submit.prevent="search">
        <label for="site-search" class="visually-hidden">{{ t('searchBtn') }}</label>
        <input
          id="site-search"
          v-model="keyword"
          type="search"
          :placeholder="t('searchPlaceholder')"
          maxlength="50"
        />
        <button type="submit" class="search-btn">{{ t('searchBtn') }}</button>
      </form>

      <nav class="nav" aria-label="主要導覽">
        <RouterLink to="/products">{{ t('navProducts') }}</RouterLink>
        <RouterLink v-if="siteConfig.showFaqLink" to="/faq">{{ t('navFaq') }}</RouterLink>
        <RouterLink to="/cart" data-test="cart-link" class="cart-link">
          {{ t('navCart')
          }}<span v-if="cartStore.cart?.item_count" class="count">{{ cartStore.cart.item_count }}</span>
        </RouterLink>
        <template v-if="auth.isLoggedIn">
          <RouterLink to="/orders">{{ t('navOrders') }}</RouterLink>
          <RouterLink v-if="auth.isAdmin" to="/admin/products">{{ t('navAdmin') }}</RouterLink>
          <button type="button" class="link-btn" @click="logout">
            {{ t('navLogout') }} {{ auth.user?.name }}
          </button>
        </template>
        <RouterLink v-else to="/login" class="login-pill">{{ t('navLogin') }}</RouterLink>
        <button
          type="button"
          class="lang-btn"
          data-test="lang-toggle"
          :aria-label="locale === 'zh-TW' ? 'Switch to English' : '切換為繁體中文'"
          @click="toggle"
        >
          {{ locale === 'zh-TW' ? 'EN' : '繁中' }}
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--color-ink);
  color: #fff;
  box-shadow: 0 2px 12px rgb(21 43 38 / 0.16);
}
.announce {
  background: var(--color-ink-hover);
  border-bottom: 1px solid rgb(255 255 255 / 0.1);
  font-size: 0.8rem;
  color: rgb(255 255 255 / 0.88);
}
.announce-inner {
  max-width: var(--page-width);
  margin: 0 auto;
  padding: 6px var(--space-4);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-1) var(--space-3);
}
.dot {
  opacity: 0.45;
}
.inner {
  max-width: var(--page-width);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3) var(--space-4);
}
.brand {
  color: #fff;
  text-decoration: none;
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
}
.brand-name {
  font-family: var(--font-display);
  font-size: 1.32rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.brand-tagline {
  font-size: 0.82rem;
  opacity: 0.78;
}
.search {
  display: flex;
  flex: 1 1 180px;
  max-width: 310px;
  background: #fff;
  border-radius: 999px;
  padding: 2px;
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.08);
}
.search input {
  flex: 1;
  min-width: 0;
  height: 34px;
  border: 0;
  border-radius: 999px 0 0 999px;
  padding: 0 var(--space-3) 0 var(--space-4);
  font: inherit;
  font-size: var(--text-sm);
  background: transparent;
  color: var(--color-text);
}
.search input:focus {
  outline: none;
}
.search-btn {
  height: 34px;
  border: 0;
  border-radius: 999px;
  padding: 0 var(--space-3);
  background: var(--color-ink-soft);
  color: var(--color-ink);
  font: inherit;
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.18s ease;
}
.search-btn:hover {
  background: #d4e3de;
}
.nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-4);
  margin-left: auto;
  align-items: center;
}
.nav a,
.link-btn {
  color: rgb(255 255 255 / 0.92);
  text-decoration: none;
  font-size: var(--text-sm);
  transition: opacity 0.18s ease;
}
.nav a:hover,
.link-btn:hover {
  color: #fff;
  opacity: 0.85;
}
.nav a.router-link-active {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 6px;
}
.login-pill {
  padding: 4px 14px;
  border: 1px solid rgb(255 255 255 / 0.45);
  border-radius: 999px;
}
.login-pill:hover {
  background: rgb(255 255 255 / 0.12);
}
.lang-btn {
  padding: 3px 10px;
  border: 1px solid rgb(255 255 255 / 0.45);
  border-radius: 999px;
  background: rgb(255 255 255 / 0.1);
  color: #fff;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background-color 0.16s ease;
}
.lang-btn:hover {
  background: rgb(255 255 255 / 0.22);
}
.link-btn {
  background: none;
  border: 0;
  cursor: pointer;
  font: inherit;
  font-size: var(--text-sm);
  padding: 0;
}
.count {
  display: inline-block;
  min-width: 1.45em;
  margin-left: var(--space-1);
  padding: 0 5px;
  border-radius: 999px;
  background: var(--color-seal);
  color: #fff;
  text-align: center;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.45em;
}
@media (max-width: 820px) {
  .brand-tagline {
    display: none;
  }
}
</style>
