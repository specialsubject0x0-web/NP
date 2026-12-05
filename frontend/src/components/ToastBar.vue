<!-- 全站浮動通知列：顯示操作成功或錯誤回饋，幾秒後自動消失。 -->
<script setup lang="ts">
import { useToastStore } from '@/stores/toast'

const toast = useToastStore()
</script>

<template>
  <Transition name="toast">
    <div v-if="toast.message" class="toast" :class="`toast--${toast.kind}`" role="status" aria-live="polite">
      <span>{{ toast.message }}</span>
      <button type="button" class="close" aria-label="關閉通知" @click="toast.clear()">×</button>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  right: var(--space-5);
  top: 104px;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  max-width: min(380px, calc(100vw - 32px));
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-lg);
  color: #fff;
  font-size: var(--text-sm);
  font-weight: 600;
  box-shadow: var(--shadow-lg);
}
.toast--ok {
  background: var(--color-ink);
  border-left: 4px solid #6ee7b7;
}
.toast--error {
  background: var(--color-error);
  border-left: 4px solid #fecaca;
}
.close {
  background: none;
  border: 0;
  color: rgb(255 255 255 / 0.8);
  font-size: 1.2rem;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
}
.close:hover {
  color: #fff;
}
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
