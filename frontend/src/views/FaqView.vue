<!-- 常見問題頁：支援繁體中文 / English 雙語搜尋、分類切換與手風琴折疊。 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocale } from '@/composables/useLocale'
import {
  faqCategories,
  faqItems,
  getCategoryName,
  getFaqContent,
  searchFaq,
  type FaqCategoryId,
} from '@/content/faqData'

const { locale, t } = useLocale()
const query = ref('')
const selectedCategory = ref<FaqCategoryId | null>(null)
const openId = ref<string | null>(faqItems[0]?.id ?? null)

const visibleItems = computed(() => searchFaq(query.value, selectedCategory.value, locale.value))
const isSearching = computed(() => query.value.trim().length > 0)

function toggle(id: string): void {
  openId.value = openId.value === id ? null : id
}

function resetSearch(): void {
  query.value = ''
  selectedCategory.value = null
}
</script>

<template>
  <div class="page">
    <header class="faq-head">
      <h1>{{ t('faqTitle') }}</h1>
      <p class="muted">{{ t('faqSub', { n: faqItems.length }) }}</p>
    </header>

    <div class="toolbar panel">
      <div class="field search-field">
        <label for="faq-search">{{ t('faqSearchLabel') }}</label>
        <input
          id="faq-search"
          v-model="query"
          type="search"
          :placeholder="t('faqSearchPlaceholder')"
          maxlength="60"
        />
      </div>
      <div class="tabs" role="tablist" aria-label="問題分類">
        <button
          type="button"
          class="tab"
          :class="{ active: selectedCategory === null }"
          @click="selectedCategory = null"
        >
          {{ t('faqAllTab', { n: faqItems.length }) }}
        </button>
        <button
          v-for="cat in faqCategories"
          :key="cat.id"
          type="button"
          class="tab"
          :class="{ active: selectedCategory === cat.id }"
          @click="selectedCategory = cat.id"
        >
          {{ getCategoryName(cat.id, locale) }}
        </button>
      </div>
    </div>

    <dl v-if="visibleItems.length" class="faq-list">
      <div v-for="item in visibleItems" :key="item.id" class="faq-item">
        <dt>
          <button
            type="button"
            class="acc-trigger"
            :aria-expanded="isSearching || openId === item.id"
            @click="toggle(item.id)"
          >
            <span class="acc-left">
              <span class="badge">{{ getCategoryName(item.category, locale) }}</span>
              <span class="q-text">{{ getFaqContent(item, locale).question }}</span>
            </span>
            <span class="chevron" aria-hidden="true">{{
              isSearching || openId === item.id ? '−' : '＋'
            }}</span>
          </button>
        </dt>
        <dd v-show="isSearching || openId === item.id" class="acc-body">
          <p class="answer">{{ getFaqContent(item, locale).answer }}</p>
          <RouterLink
            v-if="getFaqContent(item, locale).action"
            :to="getFaqContent(item, locale).action!.to"
            class="inline-link"
          >
            {{ getFaqContent(item, locale).action!.text }} →
          </RouterLink>
        </dd>
      </div>
    </dl>

    <div v-else class="empty panel">
      <p>{{ t('faqEmpty', { q: query }) }}</p>
      <button type="button" class="btn btn--ghost btn--small" @click="resetSearch">
        {{ t('faqResetBtn') }}
      </button>
    </div>

    <aside class="help-box panel">
      <h2>{{ t('faqHelpTitle') }}</h2>
      <p class="muted">{{ t('faqHelpDesc') }}</p>
    </aside>
  </div>
</template>

<style scoped>
.faq-head {
  margin-bottom: var(--space-4);
}
.faq-head p {
  margin: 0;
  font-size: var(--text-sm);
}
.toolbar {
  margin-bottom: var(--space-5);
  padding: var(--space-4);
}
.search-field {
  margin-bottom: var(--space-3);
}
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.tab {
  padding: 6px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: var(--text-sm);
  cursor: pointer;
  transition:
    background-color 0.16s ease,
    border-color 0.16s ease;
}
.tab:hover {
  border-color: var(--color-ink);
  background: var(--color-ink-soft);
}
.tab.active {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: #fff;
  font-weight: 600;
}
.faq-list {
  margin: 0;
  display: grid;
  gap: var(--space-3);
}
.faq-item {
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}
dt {
  margin: 0;
}
.acc-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 0;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.acc-trigger:hover {
  background: var(--color-surface-warm);
}
.acc-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}
.badge {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--color-ink-soft);
  color: var(--color-ink);
  font-size: 0.75rem;
  font-weight: 700;
}
.q-text {
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 700;
}
.chevron {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-ink);
  flex-shrink: 0;
}
.acc-body {
  margin: 0;
  padding: 0 var(--space-4) var(--space-4);
  border-top: 1px solid var(--color-line);
  background: var(--color-surface-warm);
}
.answer {
  margin: var(--space-3) 0 0;
  white-space: pre-line;
  color: var(--color-text);
}
.inline-link {
  display: inline-block;
  margin-top: var(--space-3);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
}
.inline-link:hover {
  text-decoration: underline;
}
.empty {
  text-align: center;
  padding: var(--space-6);
}
.empty p {
  margin: 0 0 var(--space-3);
  color: var(--color-muted);
}
.help-box {
  margin-top: var(--space-6);
}
.help-box h2 {
  font-size: var(--text-lg);
  margin-bottom: var(--space-1);
}
.help-box p {
  margin: 0;
  font-size: var(--text-sm);
}
</style>
