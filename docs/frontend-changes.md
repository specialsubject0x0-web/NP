# 前端修改紀錄

> 學生要手動修改前端時，**動手前先在這裡登記**「預計修改什麼」；老師即時修改時也請登記。
> 範本見 `docs/templates/frontend-change.md`。完成後更新狀態。
> Agent 動手前會先讀這份紀錄與 `git diff`，避免覆蓋你們的修改。

## 老師要求
- 老師說明：做到什麼程度、做成什麼樣子由老師決定；我們只需要告訴老師「會修改什麼」
- 至少需要修改的前端項目：替換 16 件商品圖片資源（附出處紀錄）、重新設計原創網站配色與版面、新增電商互動體驗（優惠碼一鍵複製、免運進度條、同分類相關推薦）
- 繳交格式：GitHub 倉庫＋課堂簡報與現場 Demo

## 修改紀錄

| 日期 | 修改者 | 檔案 | 修改內容 | 預期效果 | 影響 API？ | 狀態 |
|---|---|---|---|---|---|---|
| 2026-12-05 | 李岳融 | `frontend/src/theme/tokens.css`, `frontend/src/theme/base.css` | 更換為原創「杉木深綠 × 暖麻米白 × 陶土赤褐」配色系統，加入層次陰影、圓角與按鈕/表單微互動過渡 | 跳脫單調灰藍底色，建立具辨識度且與各大電商區隔的原創選物風格 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/config/product-images.ts`, `frontend/src/components/ProductImage.vue`, `frontend/public/images/products/p1.jpg~p16.jpg`, `docs/image-sources.md` | 新增 16 件商品實拍圖與對應表，更新 `ProductImage.vue` 優先顯示商品照並保留載入失敗時退回字塊的機制，同步建立出處表 | 取代原本單字色塊，提升商城真實感且支援離線 Demo | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/components/SiteHeader.vue` | 頁首改為置頂（sticky）、新增頂部優惠活動公告列、優化膠囊搜尋框與登入膠囊按鈕 | 捲動頁面時隨時可搜尋與查看購物車，介面更接近成熟電商體驗 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/views/HomeView.vue`, `frontend/src/components/ProductCard.vue` | 重設首頁主視覺卡片與可點擊實拍商品展示、升級分類導覽卡片、新增「店內優惠券一鍵複製」區塊與商品卡片懸停放大動效 | 豐富首頁資訊層次，Demo 時可直接一鍵複製優惠碼帶入結帳 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/views/CartView.vue` | 購物車頁新增「滿 NT$1,000 免運進度條」視覺提示（實際金額仍由後端計算） | 讓使用者直覺掌握距離免運門檻還差多少金額 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/views/ProductDetailView.vue` | 新增麵包屑導覽、配送與服務亮點清單，以及「同分類推薦」商品區塊 | 提升商品詳情頁完整度與站內瀏覽動線 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/stores/toast.ts`, `frontend/src/components/ToastBar.vue`, `frontend/src/App.vue`, `frontend/src/components/ProductCard.vue` | 新增全站浮動 Toast 通知元件與商品卡片「快速加入購物車 → 原地切換 `− 已加 N 件 +`」即時同步控制（含庫存上限鎖定） | 兼顧極簡美感與多件加購效率，達庫存上限即時鎖定防呆 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/components/CheckoutStepper.vue`, `frontend/src/views/CheckoutView.vue`, `frontend/src/views/OrderDetailView.vue` | 新增結帳三步驟進度條、結帳頁商品縮圖與優惠碼快速套用標籤 | 讓購物車 → 結帳 → 訂單成立的完整閉環更清晰流暢 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/components/ProductFilters.vue`, `frontend/src/views/ProductListView.vue` | 新增篩選一鍵「清除」按鈕、修正輸入數字後「清除」按鈕溢出卡片破版問題、新增載入骨架屏（Skeleton）與友善空狀態面板 | 補齊 Loading／Empty 狀態細節並確保各種寬度下按鈕單行對齊不超出容器 | 否 | 已完成 |
| 2026-12-05 | 李岳融 | `frontend/src/content/faqData.ts`, `frontend/src/components/CustomerService.vue`, `frontend/src/views/FaqView.vue`, `frontend/src/components/ToastBar.vue`, `frontend/src/App.vue` | 建立 5 大分類 × 14 題共用常見問題題庫，升級右下角兩層式分類客服小幫手與 `/faq` 搜尋＋手風琴頁面，並將 Toast 調至右上方避免重疊 | 客服與 FAQ 頁單一資料來源 100% 一致，離線 Demo 穩定運作 | 否 | 已完成 |
| 2026-12-06 | 李岳融 | `frontend/src/locales/messages.ts`, `frontend/src/composables/useLocale.ts`, `SiteHeader.vue`, `HomeView.vue`, `ProductCard.vue`, `ProductFilters.vue`, `ProductListView.vue`, `ProductDetailView.vue`, `CartView.vue`, `CheckoutView.vue`, `OrderDetailView.vue`, `CustomerService.vue`, `FaqView.vue` | 新增前端展示層「繁體中文 / English」雙語切換功能（頁首 `EN / 繁中` 膠囊切換鈕、16 件商品與 4 分類英文對照、14 題雙語 FAQ 與完整結帳流程翻譯） | 配合 12/15 英文簡報現場即時切換英文介面 Demo，不影響後端 API 契約與既有測試 | 否 | 已完成 |
| 2026-12-06 | 李岳融 | `frontend/index.html`, `site.config.ts`, `home.json`, `footer.json`, `messages.ts` | 將網站中文品牌名稱由「小日子雜貨舖」正式更名為「日常拾集」，並同步更新客服小幫手標題與測試 | 建立更獨特的原創品牌名稱，並串接後端真實 SQLite 資料庫運行 | 否 | 已完成 |
