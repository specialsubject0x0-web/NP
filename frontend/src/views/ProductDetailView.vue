<!-- 商品詳情：支援雙語顯示、麵包屑、大圖、價格、庫存、服務說明、加入購物車與同分類推薦。 -->
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ApiError } from '@/api/client'
import { fetchProduct, fetchProducts } from '@/api/products'
import type { Product } from '@/api/types'
import ErrorMessage from '@/components/ErrorMessage.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import ProductImage from '@/components/ProductImage.vue'
import QuantityInput from '@/components/QuantityInput.vue'
import StockStamp from '@/components/StockStamp.vue'
import { formatPrice } from '@/composables/format'
import { useLocale } from '@/composables/useLocale'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useToastStore } from '@/stores/toast'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const cart = useCartStore()
const toast = useToastStore()
const { t, productName, productDesc } = useLocale()

const product = ref<Product | null>(null)
const related = ref<Product[]>([])
const notFound = ref(false)
const quantity = ref(1)
const error = ref<string | null>(null)
const added = ref(false)
const busy = ref(false)

const displayName = computed(() => (product.value ? productName(product.value.id, product.value.name) : ''))
const displayDesc = computed(() =>
  product.value ? productDesc(product.value.id, product.value.description) : '',
)

async function loadProduct(id: number): Promise<void> {
  product.value = null
  related.value = []
  notFound.value = false
  error.value = null
  added.value = false
  quantity.value = 1

  try {
    const data = await fetchProduct(id)
    product.value = data
    if (data.category_id != null) {
      const list = await fetchProducts({ category_id: data.category_id, page_size: 5 }).catch(() => null)
      related.value = (list?.items ?? []).filter((item) => item.id !== data.id).slice(0, 4)
    }
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound.value = true
    else error.value = (e as Error).message
  }
}

onMounted(() => void loadProduct(Number(route.params.id)))

watch(
  () => route.params.id,
  (newId) => {
    if (newId != null) void loadProduct(Number(newId))
  },
)

async function addToCart(): Promise<void> {
  if (!product.value) return
  if (!auth.isLoggedIn) {
    void router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }
  error.value = null
  added.value = false
  busy.value = true
  try {
    await cart.add(product.value.id, quantity.value)
    added.value = true
    toast.show(t('toastAddedQty', { name: displayName.value, n: quantity.value }))
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="page">
    <div v-if="notFound" class="panel">
      <h1>{{ t('notFoundProduct') }}</h1>
      <p>
        {{ t('notFoundProductDesc') }}<RouterLink to="/products">{{ t('backToProducts') }}</RouterLink>
      </p>
    </div>
    <template v-else-if="product">
      <nav class="breadcrumb" aria-label="目前位置">
        <RouterLink to="/">{{ t('breadcrumbHome') }}</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink to="/products">{{ t('navProducts') }}</RouterLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ displayName }}</span>
      </nav>

      <article class="detail panel">
        <div class="photo-wrap">
          <ProductImage :product-id="product.id" :name="displayName" :color="product.image_color" size="lg" />
        </div>
        <div class="info">
          <h1>{{ displayName }}</h1>
          <p class="price big">{{ formatPrice(product.price) }}</p>
          <p class="desc">{{ displayDesc }}</p>
          <p class="stock">
            <span class="muted">{{ t('stockCount', { n: product.stock }) }}</span>
            <StockStamp :stock="product.stock" />
          </p>
          <div v-if="product.stock > 0" class="buy">
            <QuantityInput v-model="quantity" :max="product.stock" />
            <button class="btn" :disabled="busy" @click="addToCart">{{ t('addToCart') }}</button>
          </div>
          <p v-if="added" class="ok" role="status">
            {{ t('addedToCart') }}<RouterLink to="/cart">{{ t('goCheckoutShort') }}</RouterLink>
          </p>
          <ErrorMessage :message="error" />

          <ul class="service-list" aria-label="配送與服務說明">
            <li>{{ t('service1') }}</li>
            <li>{{ t('service2') }}</li>
            <li>{{ t('service3') }}</li>
          </ul>
        </div>
      </article>

      <section v-if="related.length" class="related">
        <h2>{{ t('relatedTitle') }}</h2>
        <ProductGrid :products="related" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-muted);
}
.breadcrumb a {
  text-decoration: none;
}
.breadcrumb a:hover {
  text-decoration: underline;
}
.detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
  align-items: start;
}
.photo-wrap {
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-line);
}
.big {
  font-size: 1.85rem;
  margin: 0 0 var(--space-4);
}
.desc {
  line-height: 1.8;
  color: var(--color-text);
}
.info p {
  max-width: 34em;
}
.stock {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}
.buy {
  display: flex;
  gap: var(--space-3);
  margin: var(--space-5) 0;
}
.ok {
  color: var(--color-ok);
  font-weight: 600;
}
.service-list {
  list-style: none;
  padding: var(--space-4) 0 0;
  margin: var(--space-5) 0 0;
  border-top: 1px solid var(--color-line);
  display: grid;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-muted);
}
.service-list li::before {
  content: '• ';
  color: var(--color-ink);
  font-weight: 700;
}
.related {
  margin-top: var(--space-6);
}
@media (max-width: 760px) {
  .detail {
    grid-template-columns: 1fr;
  }
}
</style>
