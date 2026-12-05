<!-- 小日子客服小幫手：支援繁體中文 / English 雙語兩層式分類 FAQ 助理。 -->
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import {
  faqCategories,
  getCategoryName,
  getFaqByCategory,
  getFaqContent,
  searchFaq,
  type FaqCategoryId,
  type FaqItem,
} from '@/content/faqData'

interface ChatMessage {
  id: number
  sender: 'bot' | 'user'
  text: string
  categoryTag?: string
  action?: { text: string; to: string }
}

const router = useRouter()
const { locale, t } = useLocale()
const open = ref(false)
const activeCategory = ref<FaqCategoryId | null>(null)
const input = ref('')
const showTicketForm = ref(false)
const ticketNote = ref('')
const ticketSeq = ref(1)
const bodyEl = ref<HTMLElement | null>(null)
let nextId = 2

const messages = ref<ChatMessage[]>([{ id: 1, sender: 'bot', text: t('supportWelcome') }])

// 切換語言時同步更新初始歡迎詞
watch(locale, () => {
  if (messages.value.length === 1 && messages.value[0]?.id === 1) {
    messages.value[0].text = t('supportWelcome')
  }
})

const activeCategoryName = computed(() =>
  activeCategory.value ? getCategoryName(activeCategory.value, locale.value) : '',
)
const activeQuestions = computed(() => (activeCategory.value ? getFaqByCategory(activeCategory.value) : []))

async function scrollToBottom(): Promise<void> {
  await nextTick()
  if (bodyEl.value) bodyEl.value.scrollTop = bodyEl.value.scrollHeight
}

function askItem(item: FaqItem): void {
  const content = getFaqContent(item, locale.value)
  messages.value.push({ id: nextId++, sender: 'user', text: content.question })
  messages.value.push({
    id: nextId++,
    sender: 'bot',
    categoryTag: getCategoryName(item.category, locale.value),
    text: content.answer,
    action: content.action,
  })
  void scrollToBottom()
}

function send(): void {
  const text = input.value.trim()
  if (!text) return
  input.value = ''
  messages.value.push({ id: nextId++, sender: 'user', text })
  const matches = searchFaq(text, null, locale.value)
  if (matches.length > 0) {
    const top = matches[0]!
    const content = getFaqContent(top, locale.value)
    const extraHint = matches.length > 1 ? `\n\n${t('supportMoreHint', { n: matches.length - 1 })}` : ''
    messages.value.push({
      id: nextId++,
      sender: 'bot',
      categoryTag: getCategoryName(top.category, locale.value),
      text: `${content.question}\n${content.answer}${extraHint}`,
      action: content.action ?? { text: t('supportGoFaq'), to: '/faq' },
    })
  } else {
    messages.value.push({
      id: nextId++,
      sender: 'bot',
      text: t('supportFallback'),
      action: { text: t('supportGoFaq'), to: '/faq' },
    })
  }
  void scrollToBottom()
}

function submitTicket(): void {
  const note = ticketNote.value.trim()
  if (!note) return
  const code = `DEMO-20261215-${String(ticketSeq.value++).padStart(3, '0')}`
  ticketNote.value = ''
  showTicketForm.value = false
  messages.value.push({ id: nextId++, sender: 'user', text: note })
  messages.value.push({
    id: nextId++,
    sender: 'bot',
    text: t('supportTicketReply', { code }),
  })
  void scrollToBottom()
}

function go(to: string): void {
  open.value = false
  void router.push(to)
}
</script>

<template>
  <div class="support-root">
    <section v-if="open" class="drawer" :aria-label="t('supportTitle')">
      <header class="drawer-head">
        <div>
          <h2 class="drawer-title">{{ t('supportTitle') }}</h2>
          <p class="drawer-sub">{{ t('supportSub') }}</p>
        </div>
        <button type="button" class="icon-close" aria-label="Close" @click="open = false">×</button>
      </header>

      <div ref="bodyEl" class="drawer-body">
        <div v-for="m in messages" :key="m.id" class="msg" :class="`msg--${m.sender}`">
          <span v-if="m.categoryTag" class="cat-tag">{{ m.categoryTag }}</span>
          <p class="bubble">{{ m.text }}</p>
          <button v-if="m.action" type="button" class="action-link" @click="go(m.action.to)">
            {{ m.action.text }} →
          </button>
        </div>
      </div>

      <div class="menu-box">
        <template v-if="!activeCategory">
          <div class="menu-head">
            <span>{{ t('supportChooseCat') }}</span>
            <button type="button" class="text-btn" @click="showTicketForm = !showTicketForm">
              {{ showTicketForm ? t('supportBackSearch') : t('supportLeaveMsg') }}
            </button>
          </div>
          <div class="cat-grid">
            <button
              v-for="cat in faqCategories"
              :key="cat.id"
              type="button"
              class="cat-btn"
              @click="activeCategory = cat.id"
            >
              <span class="cat-title">{{ getCategoryName(cat.id, locale) }}</span>
              <span class="cat-arrow" aria-hidden="true">›</span>
            </button>
          </div>
        </template>

        <template v-else>
          <div class="menu-head">
            <button type="button" class="back-btn" @click="activeCategory = null">
              {{ t('supportBackCat') }}
            </button>
            <span class="menu-current">{{ activeCategoryName }}</span>
          </div>
          <div class="q-list">
            <button
              v-for="item in activeQuestions"
              :key="item.id"
              type="button"
              class="q-btn"
              @click="askItem(item)"
            >
              {{ getFaqContent(item, locale).question }}
            </button>
          </div>
        </template>
      </div>

      <form v-if="showTicketForm" class="ticket-form" @submit.prevent="submitTicket">
        <label for="support-ticket" class="visually-hidden">{{ t('supportLeaveMsg') }}</label>
        <textarea
          id="support-ticket"
          v-model="ticketNote"
          rows="2"
          maxlength="200"
          :placeholder="t('supportTicketPlaceholder')"
        />
        <button type="submit" class="btn btn--small">{{ t('supportTicketSubmit') }}</button>
      </form>

      <form v-else class="input-bar" @submit.prevent="send">
        <label for="support-input" class="visually-hidden">{{ t('searchBtn') }}</label>
        <input
          id="support-input"
          v-model="input"
          type="text"
          maxlength="80"
          :placeholder="t('supportInputPlaceholder')"
        />
        <button type="submit" class="send-btn">{{ t('searchBtn') }}</button>
      </form>
    </section>

    <button
      type="button"
      class="fab"
      :aria-expanded="open"
      :aria-label="t('supportTitle')"
      @click="open = !open"
    >
      {{ open ? t('supportFabClose') : t('supportFabOpen') }}
    </button>
  </div>
</template>

<style scoped>
.support-root {
  position: fixed;
  right: var(--space-5);
  bottom: var(--space-5);
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-3);
}
.fab {
  min-height: 46px;
  padding: 0 var(--space-5);
  border: 0;
  border-radius: 999px;
  background: var(--color-ink);
  color: #fff;
  font: inherit;
  font-size: var(--text-sm);
  font-weight: 700;
  cursor: pointer;
  box-shadow: var(--shadow-lg);
  transition:
    background-color 0.18s ease,
    transform 0.18s ease;
}
.fab:hover {
  background: var(--color-ink-hover);
  transform: translateY(-2px);
}
.drawer {
  width: min(370px, calc(100vw - 32px));
  max-height: min(560px, calc(100vh - 105px));
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}
.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  background: var(--color-ink);
  color: #fff;
}
.drawer-title {
  margin: 0;
  font-size: 1rem;
  color: #fff;
}
.drawer-sub {
  margin: 2px 0 0;
  font-size: 0.75rem;
  opacity: 0.82;
}
.icon-close {
  background: none;
  border: 0;
  color: #fff;
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
}
.drawer-body {
  flex: 1;
  min-height: 140px;
  overflow-y: auto;
  padding: var(--space-3);
  background: var(--color-paper);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.msg {
  display: flex;
  flex-direction: column;
  max-width: 90%;
}
.msg--bot {
  align-self: flex-start;
}
.msg--user {
  align-self: flex-end;
}
.cat-tag {
  align-self: flex-start;
  margin-bottom: 3px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--color-ink-soft);
  color: var(--color-ink);
  font-size: 0.7rem;
  font-weight: 700;
}
.bubble {
  margin: 0;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius);
  font-size: var(--text-sm);
  line-height: 1.55;
  white-space: pre-line;
}
.msg--bot .bubble {
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  color: var(--color-text);
}
.msg--user .bubble {
  background: var(--color-ink);
  color: #fff;
}
.action-link {
  align-self: flex-start;
  margin-top: 4px;
  padding: 3px 10px;
  border: 1px solid var(--color-ink);
  border-radius: 999px;
  background: var(--color-ink-soft);
  color: var(--color-ink);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}
.action-link:hover {
  background: var(--color-ink);
  color: #fff;
}
.menu-box {
  padding: var(--space-2) var(--space-3);
  border-top: 1px solid var(--color-line);
  background: var(--color-surface-warm);
}
.menu-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-muted);
}
.menu-current {
  color: var(--color-ink);
  font-weight: 700;
}
.text-btn,
.back-btn {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}
.text-btn {
  color: var(--color-seal);
}
.back-btn {
  color: var(--color-ink);
}
.cat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.cat-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 10px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
  transition:
    border-color 0.16s ease,
    background-color 0.16s ease;
}
.cat-btn:hover {
  border-color: var(--color-ink);
  background: var(--color-ink-soft);
}
.cat-title {
  font-weight: 600;
  color: var(--color-ink);
}
.cat-arrow {
  font-size: 0.95rem;
  color: var(--color-muted);
  line-height: 1;
}
.q-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.q-btn {
  text-align: left;
  padding: 7px 10px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}
.q-btn:hover {
  border-color: var(--color-ink);
  background: var(--color-ink-soft);
}
.input-bar {
  display: flex;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-top: 1px solid var(--color-line);
  background: var(--color-surface);
}
.input-bar input {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  font: inherit;
  font-size: var(--text-sm);
}
.send-btn {
  height: 36px;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: var(--radius);
  background: var(--color-ink);
  color: #fff;
  font: inherit;
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ticket-form {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-3);
  border-top: 1px solid var(--color-line);
  background: var(--color-surface);
}
.ticket-form textarea {
  width: 100%;
  padding: var(--space-2);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  font: inherit;
  font-size: var(--text-sm);
  resize: none;
}
</style>
