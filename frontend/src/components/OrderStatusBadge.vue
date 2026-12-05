<!-- 訂單狀態標籤：支援繁體中文 / English 雙語顯示。 -->
<script setup lang="ts">
import { computed } from 'vue'
import type { OrderStatus } from '@/api/types'
import { STATUS_LABELS } from '@/composables/format'
import { useLocale } from '@/composables/useLocale'

const props = defineProps<{ status: OrderStatus }>()
const { isEn } = useLocale()

const EN_STATUS: Record<OrderStatus, string> = {
  pending_payment: 'Pending Payment',
  paid: 'Paid',
  shipped: 'Shipped',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

const label = computed(() => (isEn.value ? EN_STATUS[props.status] : STATUS_LABELS[props.status]))
</script>

<template>
  <span class="badge" :class="`badge--${status}`">{{ label }}</span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 0 var(--space-2);
  border-radius: 3px;
  font-size: var(--text-sm);
  font-weight: 600;
  border: 1px solid currentColor;
}
.badge--pending_payment {
  color: var(--color-seal);
}
.badge--paid,
.badge--shipped {
  color: var(--color-ink);
}
.badge--completed {
  color: var(--color-ok);
}
.badge--cancelled {
  color: var(--color-muted);
}
</style>
