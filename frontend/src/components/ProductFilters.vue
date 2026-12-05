<!-- 商品篩選：支援雙語標籤、關鍵字、分類、價格區間、排序與一鍵清除。 -->
<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import type { Category, ProductSort } from '@/api/types'
import { useLocale } from '@/composables/useLocale'

export interface Filters {
  q: string
  category_id: number | null
  min_price: number | null
  max_price: number | null
  sort: ProductSort
}

const props = defineProps<{ categories: Category[]; modelValue: Filters }>()
const emit = defineEmits<{ apply: [filters: Filters] }>()
const { t, categoryName } = useLocale()
const form = reactive<Filters>({ ...props.modelValue })
watch(
  () => props.modelValue,
  (v) => Object.assign(form, v),
)

const hasActiveFilter = computed(
  () =>
    form.q !== '' ||
    form.category_id !== null ||
    (form.min_price !== null && String(form.min_price) !== '') ||
    (form.max_price !== null && String(form.max_price) !== '') ||
    form.sort !== 'newest',
)

function reset(): void {
  const clean: Filters = { q: '', category_id: null, min_price: null, max_price: null, sort: 'newest' }
  Object.assign(form, clean)
  emit('apply', clean)
}

const sortOptions = computed<{ value: ProductSort; label: string }[]>(() => [
  { value: 'newest', label: t('sortNewest') },
  { value: 'price_asc', label: t('sortPriceAsc') },
  { value: 'price_desc', label: t('sortPriceDesc') },
  { value: 'name', label: t('sortName') },
])
</script>

<template>
  <form class="filters panel" @submit.prevent="emit('apply', { ...form })">
    <div class="field">
      <label for="f-q">{{ t('filterKeyword') }}</label>
      <input
        id="f-q"
        v-model.trim="form.q"
        type="search"
        :placeholder="t('filterKeywordPlaceholder')"
        maxlength="50"
      />
    </div>
    <div class="field">
      <label for="f-cat">{{ t('filterCategory') }}</label>
      <select id="f-cat" v-model="form.category_id">
        <option :value="null">{{ t('filterAll') }}</option>
        <option v-for="c in categories" :key="c.id" :value="c.id">{{ categoryName(c.slug, c.name) }}</option>
      </select>
    </div>
    <div class="field">
      <label for="f-min">{{ t('filterMinPrice') }}</label>
      <input id="f-min" v-model.number="form.min_price" type="number" min="0" inputmode="numeric" />
    </div>
    <div class="field">
      <label for="f-max">{{ t('filterMaxPrice') }}</label>
      <input id="f-max" v-model.number="form.max_price" type="number" min="0" inputmode="numeric" />
    </div>
    <div class="field">
      <label for="f-sort">{{ t('filterSort') }}</label>
      <select id="f-sort" v-model="form.sort">
        <option v-for="o in sortOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
    </div>
    <div class="actions">
      <button type="submit" class="btn">{{ t('filterApply') }}</button>
      <button v-if="hasActiveFilter" type="button" class="btn btn--ghost" @click="reset">
        {{ t('filterClear') }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns:
    minmax(140px, 1.5fr)
    minmax(92px, 0.9fr)
    minmax(84px, 0.85fr)
    minmax(84px, 0.85fr)
    minmax(112px, 1fr)
    auto;
  gap: var(--space-3);
  align-items: end;
  margin-bottom: var(--space-5);
  padding: var(--space-4);
}
.field {
  margin: 0;
  min-width: 0;
}
.field input,
.field select {
  width: 100%;
  min-width: 0;
}
.actions {
  display: flex;
  gap: var(--space-2);
  flex-shrink: 0;
}
.actions .btn {
  white-space: nowrap;
  padding: 0 var(--space-4);
}
@media (max-width: 960px) {
  .filters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .actions {
    grid-column: 1 / -1;
    justify-content: flex-end;
  }
}
</style>
