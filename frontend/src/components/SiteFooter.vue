<!-- 頁尾：雙語店名與示範聲明。 -->
<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <footer class="footer">
    <div class="inner">
      <strong>{{ t('shopName') }}</strong>
      <p class="muted">{{ t('footerNote') }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--color-line);
  margin-top: var(--space-6);
  background: var(--color-surface);
}
.inner {
  max-width: var(--page-width);
  margin: 0 auto;
  padding: var(--space-5) var(--space-4);
  font-size: var(--text-sm);
}
p {
  margin: var(--space-1) 0 0;
}
</style>
