<!-- 結帳三步驟進度條：支援雙語顯示。 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/composables/useLocale'

defineProps<{ step: 1 | 2 | 3 }>()
const { t } = useLocale()

const steps = computed(() => [
  { num: 1, label: t('step1') },
  { num: 2, label: t('step2') },
  { num: 3, label: t('step3') },
])
</script>

<template>
  <ol class="stepper" aria-label="購物流程步驟">
    <li
      v-for="s in steps"
      :key="s.num"
      class="step"
      :class="{ active: s.num === step, done: s.num < step }"
      :aria-current="s.num === step ? 'step' : undefined"
    >
      <span class="dot">{{ s.num < step ? '✓' : s.num }}</span>
      <span class="label">{{ s.label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.stepper {
  list-style: none;
  padding: 0;
  margin: 0 0 var(--space-5);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
}
.step {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  color: var(--color-muted);
  font-size: var(--text-sm);
}
.step.active {
  border-color: var(--color-ink);
  background: var(--color-ink-soft);
  color: var(--color-ink);
  font-weight: 700;
}
.step.done {
  border-color: var(--color-ok);
  color: var(--color-ok);
  font-weight: 600;
}
.dot {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-size: 0.78rem;
  font-weight: 700;
  background: var(--color-line);
  color: var(--color-text);
  flex-shrink: 0;
}
.step.active .dot {
  background: var(--color-ink);
  color: #fff;
}
.step.done .dot {
  background: var(--color-ok);
  color: #fff;
}
@media (max-width: 600px) {
  .stepper {
    grid-template-columns: 1fr;
  }
}
</style>
