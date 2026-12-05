<!--
  商品圖元件：優先顯示對應的真實商品照片（見 config/product-images.ts）；
  若未設定圖片或載入失敗，則自動退回「色塊＋商品名第一個字」的印章佔位圖。
-->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getProductImageUrl } from '@/config/product-images'

const props = withDefaults(
  defineProps<{
    name: string
    color: string
    productId?: number
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    productId: undefined,
    size: 'md',
  },
)

const loadFailed = ref(false)

watch(
  () => props.productId,
  () => {
    loadFailed.value = false
  },
)

const imageUrl = computed(() => (loadFailed.value ? undefined : getProductImageUrl(props.productId)))

// Array.from 才能正確取出中文字（避免把一個字切成兩半）
const glyph = computed(
  () => Array.from(props.name.replace(/^[\s\d.\-A-Za-z]+/, ''))[0] ?? props.name.charAt(0),
)
</script>

<template>
  <div v-if="imageUrl" class="image image--photo" :class="`image--${size}`">
    <img :src="imageUrl" :alt="name" class="photo" loading="lazy" @error="loadFailed = true" />
  </div>
  <div
    v-else
    class="image image--fallback"
    :class="`image--${size}`"
    :style="{ backgroundColor: color }"
    role="img"
    :aria-label="name"
  >
    <span class="glyph" aria-hidden="true">{{ glyph }}</span>
  </div>
</template>

<style scoped>
.image {
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border-radius: var(--radius);
  overflow: hidden;
  position: relative;
  background: var(--color-surface-warm);
}
.photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}
/* 內框線，僅套用在佔位色塊上 */
.image--fallback::after {
  content: '';
  position: absolute;
  inset: 8%;
  border: 1px solid rgb(255 255 255 / 0.35);
  border-radius: 2px;
}
.glyph {
  font-family: var(--font-display);
  color: #fff;
  font-weight: 700;
  line-height: 1;
}
.image--sm .glyph {
  font-size: 1.6rem;
}
.image--md .glyph {
  font-size: clamp(3rem, 9vw, 5rem);
}
.image--lg .glyph {
  font-size: clamp(6rem, 20vw, 11rem);
}
</style>
