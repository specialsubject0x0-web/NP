<!-- 結帳（US-005、US-011）：支援雙語顯示、三步驟條、商品縮圖與快速優惠碼套用。 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { newIdempotencyKey } from '@/api/client'
import { createOrder, fetchQuote } from '@/api/orders'
import type { Quote } from '@/api/types'
import AddressPicker from '@/components/AddressPicker.vue'
import CheckoutStepper from '@/components/CheckoutStepper.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'
import PriceSummary from '@/components/PriceSummary.vue'
import ProductImage from '@/components/ProductImage.vue'
import { formatPrice } from '@/composables/format'
import { useLocale } from '@/composables/useLocale'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cart = useCartStore()
const { t, isEn, productName } = useLocale()
const quote = ref<Quote | null>(null)
const addressId = ref<number | null>(null)
const couponInput = ref('')
const appliedCoupon = ref<string | undefined>(undefined)
const error = ref<string | null>(null)
const couponError = ref<string | null>(null)
const submitting = ref(false)
const idempotencyKey = newIdempotencyKey()

const quickCoupons = computed(() =>
  isEn.value
    ? [
        { code: 'WELCOME100', label: 'WELCOME100 (NT$100 off NT$500+)' },
        { code: 'SAVE10', label: 'SAVE10 (10% off up to NT$200)' },
      ]
    : [
        { code: 'WELCOME100', label: 'WELCOME100（滿 500 折 100）' },
        { code: 'SAVE10', label: 'SAVE10（9 折最高折 200）' },
      ],
)

async function loadQuote(): Promise<void> {
  try {
    quote.value = await fetchQuote(appliedCoupon.value)
  } catch (e) {
    quote.value = null
    error.value = (e as Error).message
  }
}

async function applyCoupon(): Promise<void> {
  couponError.value = null
  const code = couponInput.value.trim()
  try {
    quote.value = await fetchQuote(code || undefined)
    appliedCoupon.value = code || undefined
  } catch (e) {
    couponError.value = (e as Error).message
  }
}

async function pickCoupon(code: string): Promise<void> {
  couponInput.value = code
  await applyCoupon()
}

async function removeCoupon(): Promise<void> {
  couponInput.value = ''
  appliedCoupon.value = undefined
  couponError.value = null
  await loadQuote()
}

async function submit(): Promise<void> {
  if (addressId.value === null || submitting.value) return
  submitting.value = true
  error.value = null
  try {
    const order = await createOrder(addressId.value, appliedCoupon.value, idempotencyKey)
    cart.clear()
    await cart.refresh().catch(() => undefined)
    void router.push({ name: 'order', params: { id: order.id }, query: { created: '1' } })
  } catch (e) {
    error.value = (e as Error).message
    submitting.value = false
  }
}

onMounted(loadQuote)
</script>

<template>
  <div class="page">
    <CheckoutStepper :step="2" />
    <h1>{{ t('checkoutTitle') }}</h1>
    <ErrorMessage :message="error" />
    <p v-if="!quote && error">
      <RouterLink to="/cart">{{ t('backToCart') }}</RouterLink>
    </p>
    <div v-if="quote" class="layout">
      <div>
        <AddressPicker v-model="addressId" />

        <form class="coupon" @submit.prevent="applyCoupon">
          <div class="field">
            <label for="coupon">{{ t('couponLabel') }}</label>
            <input id="coupon" v-model="couponInput" maxlength="32" autocomplete="off" />
          </div>
          <button type="submit" class="btn btn--ghost">{{ t('filterApply') }}</button>
          <button v-if="appliedCoupon" type="button" class="btn btn--ghost" @click="removeCoupon">
            {{ t('couponRemove') }}
          </button>
        </form>
        <div class="coupon-hints" aria-label="可用優惠碼快速套用">
          <span class="muted">{{ t('quickCouponPrefix') }}</span>
          <button
            v-for="c in quickCoupons"
            :key="c.code"
            type="button"
            class="chip"
            @click="pickCoupon(c.code)"
          >
            {{ c.label }}
          </button>
        </div>
        <ErrorMessage :message="couponError" />
      </div>

      <aside class="panel">
        <h2>{{ t('orderSummaryTitle') }}</h2>
        <ul class="items">
          <li v-for="line in quote.items" :key="line.product_id" class="item-row">
            <ProductImage
              class="item-thumb"
              :product-id="line.product_id"
              :name="productName(line.product_id, line.name)"
              color="#1e3a34"
              size="sm"
            />
            <span class="item-name">{{ productName(line.product_id, line.name) }} × {{ line.quantity }}</span>
            <span class="num">{{ formatPrice(line.line_total) }}</span>
          </li>
        </ul>
        <PriceSummary
          :subtotal="quote.subtotal"
          :discount="quote.discount"
          :shipping-fee="quote.shipping_fee"
          :total="quote.total"
          :coupon-code="quote.coupon_code"
        />
        <button class="btn submit" :disabled="addressId === null || submitting" @click="submit">
          {{ submitting ? t('submittingOrder') : t('submitOrder') }}
        </button>
        <p class="muted small">{{ t('submitOrderNote') }}</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: var(--space-6);
  align-items: start;
}
.coupon {
  display: flex;
  gap: var(--space-2);
  align-items: end;
}
.coupon .field {
  flex: 1;
  margin: 0;
}
.coupon-hints {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-2);
  font-size: 0.82rem;
}
.chip {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px dashed var(--color-ink);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  cursor: pointer;
  transition: background-color 0.16s ease;
}
.chip:hover {
  background: var(--color-ink-soft);
}
.items {
  list-style: none;
  padding: 0;
  margin: 0 0 var(--space-3);
}
.item-row {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) 0;
  border-bottom: 1px solid var(--color-line);
}
.item-row:last-child {
  border-bottom: 0;
}
.item-thumb {
  width: 44px;
  height: 44px;
}
.item-name {
  font-size: var(--text-sm);
}
.submit {
  width: 100%;
  margin-top: var(--space-4);
}
.small {
  font-size: var(--text-sm);
}
@media (max-width: 760px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
