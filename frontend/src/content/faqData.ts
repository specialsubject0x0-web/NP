// 【手動修改區】全站共用雙語常見問題題庫（5 大分類 × 14 題，支援繁體中文與 English）。
// 同時供應「右下角客服小幫手」與「/faq 常見問題頁」，修改一次兩邊同步一致。
import type { Locale } from '@/locales/messages'

export type FaqCategoryId = 'orders' | 'products' | 'returns' | 'shipping' | 'other'

export interface FaqCategory {
  id: FaqCategoryId
  name: string
  enName: string
}

export interface FaqItem {
  id: string
  category: FaqCategoryId
  question: string
  answer: string
  keywords: string[]
  action?: {
    text: string
    to: string
  }
  en: {
    question: string
    answer: string
    keywords: string[]
    actionText?: string
  }
}

export const faqCategories: readonly FaqCategory[] = [
  { id: 'orders', name: '訂單問題', enName: 'Orders & Payment' },
  { id: 'products', name: '商品問題', enName: 'Products & Stock' },
  { id: 'returns', name: '退換貨問題', enName: 'Returns & Cancellations' },
  { id: 'shipping', name: '運費與優惠', enName: 'Shipping & Coupons' },
  { id: 'other', name: '其他問題', enName: 'Other Questions' },
]

export const faqItems: readonly FaqItem[] = [
  // A. 訂單問題（3 題）
  {
    id: 'orders-1',
    category: 'orders',
    question: '如何查詢我的訂單狀態？',
    answer:
      '登入會員後，點擊頁首「我的訂單」即可看到所有歷史訂單與目前狀態（待付款、已付款、已出貨、已取消），點擊單筆訂單可檢視收件資訊與金額明細。',
    keywords: ['訂單', '查詢', '進度', '狀態', '歷史', '買了'],
    action: { text: '前往我的訂單', to: '/orders' },
    en: {
      question: 'How do I check my order status?',
      answer:
        'After signing in, click "Orders" in the top navigation to view all orders and their current status (Pending Payment, Paid, Shipped, Cancelled). Click any order to inspect full details.',
      keywords: ['order', 'status', 'track', 'history', 'check'],
      actionText: 'Go to My Orders',
    },
  },
  {
    id: 'orders-2',
    category: 'orders',
    question: '下單後可以修改或取消訂單嗎？',
    answer:
      '訂單成立後無法直接修改商品內容或地址；若狀態仍為「待付款」，您可進入該筆訂單詳情頁點擊「取消訂單」，系統會立即釋放並回補庫存，您再重新下單即可。',
    keywords: ['取消', '修改', '訂單', '重訂', '地址'],
    action: { text: '查看我的訂單', to: '/orders' },
    en: {
      question: 'Can I modify or cancel an order after placing it?',
      answer:
        'Items and shipping addresses cannot be edited after checkout. While an order is still "Pending Payment", you can cancel it from the order detail page — stock is restored immediately so you can reorder.',
      keywords: ['cancel', 'modify', 'edit', 'order', 'address'],
      actionText: 'View My Orders',
    },
  },
  {
    id: 'orders-3',
    category: 'orders',
    question: '為什麼付款時沒有要我輸入信用卡號？',
    answer:
      '本網站為課堂專題示範商城，採用「模擬金流」機制（不串接真實刷卡）。下單後點擊訂單頁的「付款（模擬）」即可體驗完整付款流程，不會收取任何真實費用。',
    keywords: ['付款', '信用卡', '刷卡', '金流', '模擬', '付錢'],
    en: {
      question: 'Why does payment not ask for a credit card number?',
      answer:
        'This store is a course demonstration project using a simulated payment gateway. Simply click "Pay Now (Simulated)" on the order page to complete the flow with zero real charges.',
      keywords: ['payment', 'pay', 'credit card', 'simulated', 'billing'],
    },
  },

  // B. 商品問題（3 題）
  {
    id: 'products-1',
    category: 'products',
    question: '為什麼部分商品無法點「加入購物車」？',
    answer:
      '當商品庫存為 0 時，商品卡片會蓋上「已售完」印章並隱藏加入購物車按鈕，避免超賣。例如「行動電源 10000mAh」目前為已售完示範狀態。',
    keywords: ['售完', '缺貨', '不能買', '庫存', '加入購物車'],
    action: { text: '瀏覽全部商品', to: '/products' },
    en: {
      question: 'Why can some products not be added to the cart?',
      answer:
        'Items with 0 stock display a "Sold Out" stamp and disable purchasing to prevent overselling (for example, the 10000mAh Portable Power Bank is set to 0 stock for demo purposes).',
      keywords: ['sold out', 'out of stock', 'unavailable', 'stock', 'cart'],
      actionText: 'Browse All Products',
    },
  },
  {
    id: 'products-2',
    category: 'products',
    question: '低庫存與限量商品有購買數量限制嗎？',
    answer:
      '有的，單一商品加入購物車的數量不得超過現有庫存。當庫存少於等於 3 件時會標示「僅剩 N 件」（如「限量手工陶杯」僅剩 1 件），達到上限時卡片與商品頁的「＋」按鈕會自動鎖定。',
    keywords: ['限量', '庫存', '上限', '數量', '僅剩', '陶杯'],
    en: {
      question: 'Are there quantity limits on low-stock or limited items?',
      answer:
        'Yes. You cannot add more units than available stock. Items with 3 or fewer units show an "Only N left" badge (like the Limited Wood-Fired Ceramic Mug with 1 left), and the "+" button locks once the limit is reached.',
      keywords: ['limit', 'limited', 'stock', 'quantity', 'mug'],
    },
  },
  {
    id: 'products-3',
    category: 'products',
    question: '如何快速找到特定分類或預算內的商品？',
    answer:
      '進入「全部商品」頁後，可同時組合關鍵字、四大分類（廚房／文具／生活／3C 配件）、最低價與最高價區間以及價格排序進行篩選，也可以隨時按「清除」一鍵重設。',
    keywords: ['搜尋', '篩選', '分類', '價格', '排序', '找商品'],
    action: { text: '前往商品列表', to: '/products' },
    en: {
      question: 'How do I filter products by category or price range?',
      answer:
        'On the "Shop All" page, combine keywords, the 4 categories (Kitchen, Stationery, Living, Tech), min/max price, and sorting options. Click "Clear" anytime to reset all filters.',
      keywords: ['search', 'filter', 'category', 'price', 'sort'],
      actionText: 'Go to Shop All',
    },
  },

  // C. 退換貨問題（3 題）
  {
    id: 'returns-1',
    category: 'returns',
    question: '收到瑕疵商品或想退換貨怎麼辦？',
    answer:
      '所有商品出貨前皆經人工檢查包裝。若收到瑕疵或品項不符，請透過客服小幫手點選「留下聯絡訊息」並附上訂單編號與狀況說明，我們會依序協助處理。',
    keywords: ['退貨', '換貨', '瑕疵', '壞掉', '售後', '鑑賞期'],
    en: {
      question: 'What should I do if I receive a defective item or need a return?',
      answer:
        'All orders are inspected before shipping. If an item arrives damaged or incorrect, click "Leave a Message" in the Support Assistant with your order ID so we can assist you.',
      keywords: ['return', 'exchange', 'defect', 'damaged', 'warranty'],
    },
  },
  {
    id: 'returns-2',
    category: 'returns',
    question: '已付款的訂單可以直接在網站上取消退款嗎？',
    answer:
      '目前第一版系統僅開放「待付款」狀態的訂單由會員自行取消；已付款或已出貨訂單的退款規則屬於下一階段規劃，需透過聯絡訊息由管理員協助確認。',
    keywords: ['退款', '已付款', '退錢', '取消'],
    en: {
      question: 'Can I cancel and refund an order that is already paid?',
      answer:
        'In Version 1, self-service cancellation is available only for "Pending Payment" orders. Paid or shipped refund workflows are planned for the next sprint and currently require admin review.',
      keywords: ['refund', 'paid', 'cancel', 'money back'],
    },
  },
  {
    id: 'returns-3',
    category: 'returns',
    question: '庫存是在加入購物車時扣，還是送出訂單才扣？',
    answer:
      '加入購物車不會預扣庫存，而是於「送出訂單」時以單一交易原子扣減，確保多人同時下單也不會超賣；若待付款訂單被取消，系統會自動將數量加回庫存。',
    keywords: ['扣庫存', '回補', '超賣', '下單'],
    en: {
      question: 'When is inventory deducted — in the cart or at checkout?',
      answer:
        'Stock is not reserved in the cart; it is deducted atomically in a single transaction when placing an order to prevent overselling. Cancelled pending orders automatically restore stock.',
      keywords: ['inventory', 'deduct', 'oversell', 'restore', 'stock'],
    },
  },

  // D. 運費與優惠（3 題）
  {
    id: 'shipping-1',
    category: 'shipping',
    question: '運費怎麼算？滿多少可以免運？',
    answer:
      '全館單筆「折扣前商品小計」滿 NT$1,000 即享免運費；未滿 NT$1,000 收取固定運費 NT$60。購物車頁提供即時免運進度條提示，實際金額以結帳頁後端試算為準。',
    keywords: ['運費', '免運', '1000', '60', '寄送', '宅配'],
    action: { text: '前往購物車看進度', to: '/cart' },
    en: {
      question: 'How is shipping calculated and how do I get free shipping?',
      answer:
        'Orders with a pre-discount subtotal of NT$1,000 or more qualify for free shipping; otherwise a flat NT$60 fee applies. Check your real-time progress bar in the Shopping Cart.',
      keywords: ['shipping', 'free shipping', 'delivery', 'fee', '1000'],
      actionText: 'Check Cart Progress',
    },
  },
  {
    id: 'shipping-2',
    category: 'shipping',
    question: '目前有哪些優惠碼？該如何使用？',
    answer:
      '店內提供兩組有效示範優惠碼：\n• WELCOME100：單筆滿 NT$500 現折 NT$100\n• SAVE10：全館 9 折（最高折抵 NT$200）\n可在首頁一鍵複製，或直接在結帳頁點選「快速套用」標籤。',
    keywords: ['優惠碼', '折扣碼', '優惠券', 'welcome100', 'save10', '折抵', 'coupon'],
    action: { text: '回首頁看優惠券', to: '/' },
    en: {
      question: 'What coupon codes are available and how do I use them?',
      answer:
        'Two active demo coupons are available:\n• WELCOME100: NT$100 off orders of NT$500+\n• SAVE10: 10% off storewide (up to NT$200)\nCopy them from the Home page or click Quick Apply at checkout.',
      keywords: ['coupon', 'promo', 'discount', 'code', 'welcome100', 'save10'],
      actionText: 'View Coupons on Home',
    },
  },
  {
    id: 'shipping-3',
    category: 'shipping',
    question: '優惠碼可以疊加使用，或同一張重複用嗎？',
    answer:
      '每筆訂單限用一張優惠碼，且不可多張疊加；部分優惠碼設有使用期限或次數上限（例如 EXPIRED50 為已過期示範碼，套用時系統會明確提示過期原因）。',
    keywords: ['疊加', '重複', '多張', '過期', 'expired50', '限制'],
    en: {
      question: 'Can I stack multiple coupons or reuse an expired code?',
      answer:
        'Only one coupon can be applied per order and codes cannot be stacked. Coupons also enforce validity dates and usage limits (try EXPIRED50 at checkout to see the expiry validation).',
      keywords: ['stack', 'multiple', 'expired', 'expired50', 'limit'],
    },
  },

  // E. 其他問題（2 題）
  {
    id: 'other-1',
    category: 'other',
    question: '為什麼結帳前一定要先登入會員？',
    answer:
      '為確保購物車、常用收件地址與歷史訂單能安全綁定到個人帳號，加入購物車與結帳皆須登入會員。測試時可使用示範帳號 demo@example.com（密碼 demo12345）。',
    keywords: ['登入', '會員', '註冊', '帳號', '密碼', 'demo'],
    action: { text: '前往登入頁', to: '/login' },
    en: {
      question: 'Why do I need to sign in before checking out?',
      answer:
        'Signing in securely binds your cart, saved shipping addresses, and order history to your account. For testing, use demo@example.com (password: demo12345).',
      keywords: ['login', 'sign in', 'account', 'member', 'demo'],
      actionText: 'Go to Sign In',
    },
  },
  {
    id: 'other-2',
    category: 'other',
    question: '找不到我的問題，要怎麼聯絡客服？',
    answer:
      '您可以點擊右下角「客服小幫手」內的「留下聯絡訊息」建立本機模擬詢問單（產生 DEMO 工單編號），或參考本頁各分類說明。',
    keywords: ['聯絡', '客服', '工單', '留言', '找不到', '幫助'],
    en: {
      question: 'How can I contact support if my question is not listed?',
      answer:
        'Open the Support Assistant in the bottom-right corner and click "Leave a Message" to generate a local Demo inquiry ticket ID.',
      keywords: ['contact', 'support', 'ticket', 'message', 'help'],
    },
  },
]

export function getFaqByCategory(categoryId: FaqCategoryId): FaqItem[] {
  return faqItems.filter((item) => item.category === categoryId)
}

export function getCategoryName(categoryId: FaqCategoryId, locale: Locale = 'zh-TW'): string {
  const cat = faqCategories.find((c) => c.id === categoryId)
  if (!cat) return ''
  return locale === 'en' ? cat.enName : cat.name
}

export function getFaqContent(item: FaqItem, locale: Locale = 'zh-TW') {
  if (locale === 'en') {
    return {
      question: item.en.question,
      answer: item.en.answer,
      action: item.action ? { text: item.en.actionText ?? item.action.text, to: item.action.to } : undefined,
    }
  }
  return {
    question: item.question,
    answer: item.answer,
    action: item.action,
  }
}

export function searchFaq(
  query: string,
  categoryId?: FaqCategoryId | null,
  locale: Locale = 'zh-TW',
): FaqItem[] {
  const q = query.trim().toLowerCase()
  return faqItems.filter((item) => {
    if (categoryId && item.category !== categoryId) return false
    if (!q) return true
    const question = (locale === 'en' ? item.en.question : item.question).toLowerCase()
    const answer = (locale === 'en' ? item.en.answer : item.answer).toLowerCase()
    const keywords = locale === 'en' ? item.en.keywords : item.keywords
    return (
      question.includes(q) ||
      answer.includes(q) ||
      keywords.some((kw) => q.includes(kw.toLowerCase()) || kw.toLowerCase().includes(q))
    )
  })
}
