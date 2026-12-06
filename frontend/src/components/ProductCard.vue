<!-- 商品卡片：支援雙語商品名稱與即時購物車同步控制（方案 B）。 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Product } from '@/api/types'
import { formatPrice } from '@/composables/format'
import { useLocale } from '@/composables/useLocale'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useToastStore } from '@/stores/toast'
import ProductImage from './ProductImage.vue'
import StockStamp from './StockStamp.vue'

const props = defineProps<{ product: Product }>()
const router = useRouter()
const auth = useAuthStore()
const cart = useCartStore()
const toast = useToastStore()
const { t, productName } = useLocale()
const busy = ref(false)

const displayName = computed(() => productName(props.product.id, props.product.name))
const inCartQty = computed(
  () => cart.cart?.items.find((i) => i.product_id === props.product.id)?.quantity ?? 0,
)
const reachedLimit = computed(() => inCartQty.value >= props.product.stock)

async function quickAdd(): Promise<void> {
  if (props.product.stock <= 0 || busy.value) return
  if (!auth.isLoggedIn) {
    toast.show(t('toastLoginFirst'), 'error')
    void router.push({ name: 'login', query: { redirect: `/products/${props.product.id}` } })
    return
  }
  busy.value = true
  try {
    await cart.add(props.product.id, 1)
    toast.show(t('toastAdded', { name: displayName.value }))
  } catch (e) {
    toast.show((e as Error).message, 'error')
  } finally {
    busy.value = false
  }
}

async function adjustQty(delta: number): Promise<void> {
  if (busy.value) return
  const next = inCartQty.value + delta
  if (next > props.product.stock) return
  busy.value = true
  try {
    if (next <= 0) {
      await cart.remove(props.product.id)
      toast.show(t('toastRemoved', { name: displayName.value }))
    } else {
      await cart.setQuantity(props.product.id, next)
    }
  } catch (e) {
    toast.show((e as Error).message, 'error')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <article class="card">
    <RouterLink :to="`/products/${product.id}`" class="link">
      <div class="media">
        <ProductImage :product-id="product.id" :name="displayName" :color="product.image_color" />
        <StockStamp class="stamp" :stock="product.stock" />
      </div>
      <div class="meta">
        <h3 class="name">{{ displayName }}</h3>
        <p class="price">{{ formatPrice(product.price) }}</p>
      </div>
    </RouterLink>
    <div class="card-foot">
      <template v-if="product.stock > 0">
        <button
          v-if="inCartQty === 0"
          type="button"
          class="btn btn--ghost btn--small quick-add"
          :disabled="busy"
          @click="quickAdd"
        >
          {{ busy ? t('adding') : t('quickAdd') }}
        </button>
        <div v-else class="qty-wrap">
          <div class="qty-bar" role="group" :aria-label="`${displayName} quantity`">
            <button
              type="button"
              class="qty-btn"
              :disabled="busy"
              :aria-label="`Decrease ${displayName}`"
              @click="adjustQty(-1)"
            >
              −
            </button>
            <span class="qty-label">{{ t('inCartQty', { n: inCartQty }) }}</span>
            <button
              type="button"
              class="qty-btn"
              :disabled="busy || reachedLimit"
              :aria-label="`Increase ${displayName}`"
              @click="adjustQty(1)"
            >
              ＋
            </button>
          </div>
          <span v-if="reachedLimit" class="limit-note">{{ t('reachedLimit') }}</span>
        </div>
      </template>
      <span v-else class="sold-out-note">{{ t('soldOutNote') }}</span>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    border-color 0.22s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-ink);
}
.card:hover :deep(.photo) {
  transform: scale(1.05);
}
.link {
  color: inherit;
  text-decoration: none;
  display: block;
  flex: 1;
}
.media {
  position: relative;
  padding: var(--space-2) var(--space-2) 0;
}
.stamp {
  position: absolute;
  right: var(--space-3);
  bottom: var(--space-2);
}
.meta {
  padding: var(--space-3) var(--space-4) var(--space-2);
}
.name {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  margin: 0 0 var(--space-1);
  color: var(--color-text);
}
.price {
  margin: 0;
  font-size: 1.05rem;
}
.card-foot {
  padding: var(--space-2) var(--space-4) var(--space-4);
}
.quick-add {
  width: 100%;
}
.qty-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.qty-bar {
  display: grid;
  grid-template-columns: 34px 1fr 34px;
  align-items: center;
  min-height: 34px;
  border: 2px solid var(--color-ink);
  border-radius: var(--radius);
  background: var(--color-ink-soft);
  overflow: hidden;
}
.qty-btn {
  height: 100%;
  border: 0;
  background: var(--color-ink);
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.16s ease;
}
.qty-btn:hover:not(:disabled) {
  background: var(--color-ink-hover);
}
.qty-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.qty-label {
  text-align: center;
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
}
.limit-note {
  text-align: center;
  font-size: 0.75rem;
  color: var(--color-seal);
  font-weight: 600;
}
.sold-out-note {
  display: block;
  text-align: center;
  padding: 6px 0;
  font-size: var(--text-sm);
  color: var(--color-muted);
}
</style>
