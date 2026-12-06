<!-- 購物車（US-003）：支援雙語顯示與免運進度條。 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import CheckoutStepper from '@/components/CheckoutStepper.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'
import ProductImage from '@/components/ProductImage.vue'
import QuantityInput from '@/components/QuantityInput.vue'
import { formatPrice } from '@/composables/format'
import { useLocale } from '@/composables/useLocale'
import { useCartStore } from '@/stores/cart'

const FREE_SHIPPING_THRESHOLD = 1000

const store = useCartStore()
const { t, productName } = useLocale()
const error = ref<string | null>(null)

const remainingForFreeShipping = computed(() =>
  Math.max(0, FREE_SHIPPING_THRESHOLD - (store.cart?.subtotal ?? 0)),
)
const shippingProgressPercent = computed(() =>
  Math.min(100, Math.round(((store.cart?.subtotal ?? 0) / FREE_SHIPPING_THRESHOLD) * 100)),
)

async function run(action: () => Promise<void>): Promise<void> {
  error.value = null
  try {
    await action()
  } catch (e) {
    error.value = (e as Error).message
    await store.refresh().catch(() => undefined)
  }
}

onMounted(() => run(() => store.refresh()))
</script>

<template>
  <div class="page">
    <CheckoutStepper :step="1" />
    <h1>{{ t('cartTitle') }}</h1>
    <ErrorMessage :message="error" />
    <template v-if="store.cart">
      <p v-if="store.cart.items.length === 0" class="empty panel">
        {{ t('cartEmpty') }}<RouterLink to="/products">{{ t('goBrowse') }}</RouterLink>
      </p>
      <template v-else>
        <div class="shipping-meter" role="status">
          <div class="meter-text">
            <span v-if="remainingForFreeShipping > 0">
              {{ t('freeShipRemain', { amount: formatPrice(remainingForFreeShipping) }) }}
            </span>
            <span v-else class="meter-done">{{ t('freeShipDone') }}</span>
            <span class="muted">{{ shippingProgressPercent }}%</span>
          </div>
          <div class="meter-track" aria-hidden="true">
            <div
              class="meter-fill"
              :class="{ done: remainingForFreeShipping === 0 }"
              :style="{ width: `${shippingProgressPercent}%` }"
            />
          </div>
        </div>

        <ul class="lines">
          <li v-for="item in store.cart.items" :key="item.product_id" class="line">
            <ProductImage
              class="thumb"
              :product-id="item.product_id"
              :name="productName(item.product_id, item.name)"
              :color="item.image_color"
              size="sm"
            />
            <div class="name">
              <RouterLink :to="`/products/${item.product_id}`">{{
                productName(item.product_id, item.name)
              }}</RouterLink>
              <div class="muted">{{ formatPrice(item.unit_price) }}{{ t('perItem') }}</div>
              <div v-if="!item.is_available" class="warn">{{ t('unavailableWarn') }}</div>
            </div>
            <QuantityInput
              :model-value="item.quantity"
              :max="Math.max(item.stock, 1)"
              :label="`${productName(item.product_id, item.name)} 數量`"
              @update:model-value="(q) => run(() => store.setQuantity(item.product_id, q))"
            />
            <div class="num line-total">{{ formatPrice(item.line_total) }}</div>
            <button class="btn btn--ghost btn--small" @click="run(() => store.remove(item.product_id))">
              {{ t('removeBtn') }}
            </button>
          </li>
        </ul>
        <div class="foot">
          <p>
            {{ t('subtotalLabel') }}
            <strong class="price">{{ formatPrice(store.cart.subtotal) }}</strong><br />
            <span class="muted">{{ t('checkoutCalcNote') }}</span>
          </p>
          <RouterLink to="/checkout" class="btn">{{ t('proceedCheckout') }}</RouterLink>
        </div>
      </template>
    </template>
  </div>
</template>

<style scoped>
.shipping-meter {
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  margin-bottom: var(--space-4);
  box-shadow: var(--shadow-sm);
}
.meter-text {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-sm);
  margin-bottom: var(--space-2);
}
.meter-done {
  color: var(--color-ok);
  font-weight: 700;
}
.meter-track {
  height: 8px;
  border-radius: 999px;
  background: var(--color-ink-soft);
  overflow: hidden;
}
.meter-fill {
  height: 100%;
  background: var(--color-ink);
  border-radius: 999px;
  transition: width 0.3s ease;
}
.meter-fill.done {
  background: var(--color-ok);
}
.lines {
  list-style: none;
  padding: 0;
  margin: 0;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.line {
  display: grid;
  grid-template-columns: 64px 1fr auto 110px auto;
  gap: var(--space-4);
  align-items: center;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-line);
}
.line:last-child {
  border-bottom: 0;
}
.warn {
  color: var(--color-error);
  font-size: var(--text-sm);
}
.line-total {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.foot {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: var(--space-5);
  margin-top: var(--space-5);
  text-align: right;
}
.empty {
  padding: var(--space-6);
  text-align: center;
}
@media (max-width: 640px) {
  .line {
    grid-template-columns: 48px 1fr;
  }
}
</style>
