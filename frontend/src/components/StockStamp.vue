<!-- 庫存印章：沒貨蓋「已售完／Sold Out」；少於等於 lowStockThreshold 蓋「僅剩 N 件／Only N left」。 -->
<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { siteConfig } from '@/config/site.config'

defineProps<{ stock: number }>()
const { t } = useLocale()
</script>

<template>
  <span v-if="stock === 0" class="stamp stamp--out">{{ t('soldOutStamp') }}</span>
  <span v-else-if="stock <= siteConfig.lowStockThreshold" class="stamp stamp--low">
    {{ t('lowStockStamp', { n: stock }) }}
  </span>
</template>

<style scoped>
.stamp {
  display: inline-block;
  padding: 2px var(--space-2);
  border: 2px solid currentColor;
  border-radius: 3px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: rgb(255 255 255 / 0.92);
  transform: rotate(-3deg);
}
.stamp--low {
  color: var(--color-seal);
}
.stamp--out {
  color: var(--color-muted);
}
</style>
