<!--
  首頁：支援繁體中文 / English 雙語切換。
-->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchCategories, fetchProducts } from '@/api/products'
import type { Category, Product } from '@/api/types'
import ProductGrid from '@/components/ProductGrid.vue'
import ProductImage from '@/components/ProductImage.vue'
import { useLocale } from '@/composables/useLocale'
import { siteConfig } from '@/config/site.config'
import { useToastStore } from '@/stores/toast'

const toast = useToastStore()
const { t, productName, categoryName, categoryNote } = useLocale()
const featured = ref<Product[]>([])
const signs = ref<Product[]>([])
const categories = ref<Category[]>([])
const copiedCode = ref<string | null>(null)

async function copyCoupon(code: string): Promise<void> {
  try {
    await navigator.clipboard?.writeText(code)
  } catch {
    // 測試環境或無剪貼簿權限時仍顯示提示
  }
  copiedCode.value = code
  toast.show(t('toastCopied', { code }))
  setTimeout(() => {
    if (copiedCode.value === code) copiedCode.value = null
  }, 2200)
}

onMounted(async () => {
  const [products, cats] = await Promise.all([
    fetchProducts({ page_size: siteConfig.featuredCount + 3, sort: 'newest' }),
    fetchCategories(),
  ]).catch(() => [null, []] as const)
  signs.value = products?.items.slice(0, 3) ?? []
  featured.value = products?.items.slice(3) ?? []
  categories.value = [...cats]
})
</script>

<template>
  <div class="page">
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">DAILY CRAFT &amp; LIVING</p>
        <h1 class="hero-title">{{ t('shopName') }}</h1>
        <p class="hero-lead">{{ t('heroLead') }}</p>
        <div class="hero-actions">
          <RouterLink to="/products" class="btn">{{ t('heroBtn') }}</RouterLink>
          <RouterLink to="/faq" class="btn btn--ghost">{{ t('heroFaqBtn') }}</RouterLink>
        </div>
        <ul class="perks" aria-label="購物特色">
          <li>{{ t('perkFreeShip') }}</li>
          <li>{{ t('perkCurated') }}</li>
          <li>{{ t('perkFast') }}</li>
        </ul>
      </div>

      <!-- 三個商品排成錯落的實拍展示卡 -->
      <div class="hero-signs">
        <RouterLink v-for="p in signs" :key="p.id" :to="`/products/${p.id}`" class="sign-item">
          <ProductImage :product-id="p.id" :name="productName(p.id, p.name)" :color="p.image_color" />
          <span class="sign-label">{{ productName(p.id, p.name) }}</span>
        </RouterLink>
      </div>
    </section>

    <p class="notice">{{ t('homeNotice') }}</p>

    <section v-if="siteConfig.showCategoriesOnHome && categories.length" class="block">
      <div class="section-head">
        <h2>{{ t('categoriesTitle') }}</h2>
        <RouterLink to="/products" class="more-link">{{ t('viewAll') }}</RouterLink>
      </div>
      <ul class="cats">
        <li v-for="c in categories" :key="c.id">
          <RouterLink :to="{ name: 'products', query: { category_id: c.id } }" class="cat-card">
            <span class="cat-name">{{ categoryName(c.slug, c.name) }}</span>
            <span class="cat-desc">{{ categoryNote(c.slug) }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <section v-if="siteConfig.showFeaturedOnHome && featured.length" class="block">
      <div class="section-head">
        <h2>{{ t('featuredTitle') }}</h2>
        <RouterLink to="/products" class="more-link">{{ t('browseMore') }}</RouterLink>
      </div>
      <ProductGrid :products="featured" />
    </section>

    <section class="block promo-section" aria-label="限時優惠碼">
      <div class="promo-head">
        <h2>{{ t('couponsTitle') }}</h2>
        <p class="muted">{{ t('couponsDesc') }}</p>
      </div>
      <div class="coupon-grid">
        <div class="coupon-card">
          <div>
            <span class="coupon-tag">{{ t('couponWelcomeTitle') }}</span>
            <p class="coupon-code">WELCOME100</p>
            <p class="muted coupon-detail">{{ t('couponWelcomeDetail') }}</p>
          </div>
          <button type="button" class="btn btn--ghost btn--small" @click="copyCoupon('WELCOME100')">
            {{ copiedCode === 'WELCOME100' ? t('copiedCode') : t('copyCode') }}
          </button>
        </div>
        <div class="coupon-card">
          <div>
            <span class="coupon-tag">{{ t('couponSaveTitle') }}</span>
            <p class="coupon-code">SAVE10</p>
            <p class="muted coupon-detail">{{ t('couponSaveDetail') }}</p>
          </div>
          <button type="button" class="btn btn--ghost btn--small" @click="copyCoupon('SAVE10')">
            {{ copiedCode === 'SAVE10' ? t('copiedCode') : t('copyCode') }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: var(--space-6);
  align-items: center;
  padding: var(--space-6);
  background: linear-gradient(135deg, #ffffff 0%, #f1efe7 100%);
  border: 1px solid var(--color-line);
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
}
.eyebrow {
  margin: 0 0 var(--space-2);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--color-seal);
}
.hero-title {
  font-size: var(--text-hero);
  letter-spacing: 0.06em;
  color: var(--color-ink);
  margin-bottom: var(--space-4);
}
.hero-lead {
  font-size: 1.08rem;
  color: var(--color-muted);
  max-width: 28em;
  margin: 0 0 var(--space-5);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}
.perks {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-muted);
}
.perks li::before {
  content: '✓ ';
  color: var(--color-ok);
  font-weight: 700;
}
.hero-signs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
  padding-bottom: var(--space-5);
}
.sign-item {
  display: block;
  background: var(--color-surface);
  padding: 6px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-line);
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease;
}
.sign-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
.hero-signs > :nth-child(2) {
  transform: translateY(var(--space-5));
}
.hero-signs > :nth-child(2):hover {
  transform: translateY(calc(var(--space-5) - 4px));
}
.sign-label {
  display: block;
  margin-top: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-text);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.notice {
  background: var(--color-ink-soft);
  border-left: 4px solid var(--color-ink);
  border-radius: var(--radius);
  padding: var(--space-3) var(--space-4);
  margin: var(--space-5) 0;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink);
}
.block {
  margin-top: var(--space-6);
}
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}
.section-head h2 {
  margin: 0;
}
.more-link {
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
}
.more-link:hover {
  text-decoration: underline;
}
.cats {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
}
.cat-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: var(--space-4) var(--space-5);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  text-decoration: none;
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}
.cat-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-ink);
  background: var(--color-surface-warm);
}
.cat-name {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-ink);
}
.cat-desc {
  font-size: 0.82rem;
  color: var(--color-muted);
}
.promo-section {
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  box-shadow: var(--shadow-sm);
}
.promo-head h2 {
  margin-bottom: var(--space-1);
}
.promo-head p {
  margin: 0 0 var(--space-4);
  font-size: var(--text-sm);
}
.coupon-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}
.coupon-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--color-surface-warm);
  border: 1px dashed var(--color-ink);
  border-radius: var(--radius);
}
.coupon-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--color-ink-soft);
  color: var(--color-ink);
  font-size: 0.75rem;
  font-weight: 600;
}
.coupon-code {
  margin: var(--space-2) 0 2px;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--color-seal);
}
.coupon-detail {
  margin: 0;
  font-size: var(--text-sm);
}
@media (max-width: 820px) {
  .hero {
    grid-template-columns: 1fr;
    padding: var(--space-5);
  }
  .hero-signs {
    padding-bottom: 0;
  }
  .hero-signs > :nth-child(2),
  .hero-signs > :nth-child(2):hover {
    transform: none;
  }
  .cats {
    grid-template-columns: repeat(2, 1fr);
  }
  .coupon-grid {
    grid-template-columns: 1fr;
  }
}
</style>
