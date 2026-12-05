<!-- 金額明細（小計、折扣、運費、總計）：支援繁體中文 / English 雙語顯示。 -->
<script setup lang="ts">
import { formatPrice } from '@/composables/format'
import { useLocale } from '@/composables/useLocale'

defineProps<{
  subtotal: number
  discount: number
  shippingFee: number
  total: number
  couponCode?: string | null
}>()
const { t } = useLocale()
</script>

<template>
  <dl class="summary">
    <div>
      <dt>{{ t('summarySubtotal') }}</dt>
      <dd>{{ formatPrice(subtotal) }}</dd>
    </div>
    <div v-if="discount > 0">
      <dt>
        {{ t('summaryDiscount') }}<span v-if="couponCode">（{{ couponCode }}）</span>
      </dt>
      <dd>−{{ formatPrice(discount) }}</dd>
    </div>
    <div>
      <dt>{{ t('summaryShipping') }}</dt>
      <dd>{{ shippingFee === 0 ? t('summaryFreeShip') : formatPrice(shippingFee) }}</dd>
    </div>
    <div class="total">
      <dt>{{ t('summaryTotal') }}</dt>
      <dd class="price">{{ formatPrice(total) }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.summary {
  margin: 0;
}
.summary div {
  display: flex;
  justify-content: space-between;
  padding: var(--space-2) 0;
  border-bottom: 1px dashed var(--color-line);
}
dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.total {
  border-bottom: 0 !important;
  font-size: var(--text-lg);
  font-weight: 700;
}
</style>
