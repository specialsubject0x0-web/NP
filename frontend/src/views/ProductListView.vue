<!--
  商品列表：搜尋、篩選、排序、分頁、載入骨架屏與空狀態提示（US-001）。
  篩選條件放在網址上，可以分享或重新整理不消失。
-->
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ApiError } from '@/api/client'
import { fetchCategories, fetchProducts } from '@/api/products'
import type { Category, Page, Product, ProductSort } from '@/api/types'
import ErrorMessage from '@/components/ErrorMessage.vue'
import PaginationNav from '@/components/PaginationNav.vue'
import ProductFilters, { type Filters } from '@/components/ProductFilters.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import { useLocale } from '@/composables/useLocale'
import { siteConfig } from '@/config/site.config'

const route = useRoute()
const router = useRouter()
const { t } = useLocale()
const categories = ref<Category[]>([])
const result = ref<Page<Product> | null>(null)
const error = ref<string | null>(null)
const loading = ref(false)

const num = (v: unknown): number | null =>
  v === undefined || v === '' || Number.isNaN(Number(v)) ? null : Number(v)

// 從網址讀出目前的篩選條件
const filters = computed<Filters>(() => ({
  q: String(route.query.q ?? ''),
  category_id: num(route.query.category_id),
  min_price: num(route.query.min_price),
  max_price: num(route.query.max_price),
  sort: (route.query.sort as ProductSort) || 'newest',
}))
const page = computed(() => num(route.query.page) ?? 1)

async function load(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    const f = filters.value
    result.value = await fetchProducts({
      q: f.q || undefined,
      category_id: f.category_id ?? undefined,
      min_price: f.min_price ?? undefined,
      max_price: f.max_price ?? undefined,
      sort: f.sort,
      page: page.value,
      page_size: siteConfig.productsPerPage,
    })
  } catch (e) {
    result.value = null
    error.value =
      e instanceof ApiError && e.status === 422 && e.code !== 'VALIDATION_ERROR'
        ? e.message
        : '搜尋條件有誤，請調整後再試'
  } finally {
    loading.value = false
  }
}

function apply(f: Filters, newPage = 1): void {
  const query: Record<string, string> = {}
  if (f.q) query.q = f.q
  if (f.category_id !== null) query.category_id = String(f.category_id)
  if (f.min_price !== null && String(f.min_price) !== '') query.min_price = String(f.min_price)
  if (f.max_price !== null && String(f.max_price) !== '') query.max_price = String(f.max_price)
  if (f.sort !== 'newest') query.sort = f.sort
  if (newPage > 1) query.page = String(newPage)
  void router.push({ name: 'products', query })
}

watch(() => route.query, load)
onMounted(async () => {
  categories.value = await fetchCategories().catch(() => [])
  await load()
})
</script>

<template>
  <div class="page">
    <h1>{{ t('productsTitle') }}</h1>
    <ProductFilters :categories="categories" :model-value="filters" @apply="apply" />
    <ErrorMessage :message="error" />
    <p v-if="result" class="muted count-line" aria-live="polite">
      {{ t('productsCount', { n: result.total }) }}
    </p>

    <div v-if="loading && !result" class="skeleton-grid" aria-label="載入商品中">
      <div v-for="n in 4" :key="n" class="skeleton-card" />
    </div>
    <ProductGrid v-else-if="result?.items.length" :products="result.items" />
    <div v-else-if="result && !loading" class="empty panel">
      <p>{{ t('productsEmpty') }}</p>
      <RouterLink to="/products" class="btn btn--ghost btn--small">{{ t('heroBtn') }}</RouterLink>
    </div>
    <PaginationNav
      v-if="result"
      :page="result.page"
      :page-size="result.page_size"
      :total="result.total"
      @change="(p) => apply(filters, p)"
    />
  </div>
</template>

<style scoped>
.count-line {
  margin: 0 0 var(--space-3);
  font-size: var(--text-sm);
}
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
}
.skeleton-card {
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-lg);
  background: linear-gradient(
    90deg,
    var(--color-line) 25%,
    var(--color-surface-warm) 50%,
    var(--color-line) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
}
@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
.empty {
  text-align: center;
  padding: var(--space-6);
}
.empty p {
  margin: 0 0 var(--space-4);
  color: var(--color-muted);
}
@media (max-width: 900px) {
  .skeleton-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
