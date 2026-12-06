# 日常拾集（Little Days Market）— 購物網站（AI 協作開發・前後端分離）

> 本專案為「網路程式設計」期末專題。前端採用 **Vue 3 + Vite + Pinia**，後端採用 **FastAPI + SQLAlchemy + SQLite（Alembic Migration）**，依 `AGENTS.md` 規範開發。

---

## 一、如何開啟網站（組員快速啟動指南）

請先確認你已拉取最新程式碼（新版程式在 `feature/frontend-redesign` 分支）：
```bash
git fetch origin
git checkout feature/frontend-redesign
```

### 模式 A：完整前後端＋真實 SQLite 資料庫（推薦・老師要求使用資料庫）

此模式下，註冊帳號、購物車、下單、扣庫存與後台修改都會**真正寫進 `backend/shop.db` 資料庫永久保存**（重新整理頁面或登出再登入都不會消失）。

#### 1. 啟動後端（終端機 1，需 Python 3.14 或 `uv`）
> 若電腦尚未安裝 `uv`，可先執行一次 `pip install uv`（`uv` 會自動下載 Python 3.14，不需手動安裝）。

**Windows PowerShell：**
```powershell
cd backend
if (!(Test-Path .env)) { Copy-Item .env.example .env }
uv sync --no-dev
uv run python -m scripts.seed                # 建立 shop.db 資料庫與 16 件商品／示範帳號
uv run uvicorn app.main:app --host 127.0.0.1 --port 8000
```

**macOS / Linux：**
```bash
cd backend
cp -n .env.example .env
uv sync --no-dev
uv run python -m scripts.seed
uv run uvicorn app.main:app --host 127.0.0.1 --port 8000
```
* 後端啟動後，可於 `http://127.0.0.1:8000/docs` 檢視互動式 Swagger API 文件。

#### 2. 啟動前端（終端機 2，需 Node.js 20+）
```bash
cd frontend
npm install
npm run dev
```
* 開啟瀏覽器前往：**http://localhost:5173/**（`/api` 會自動代理轉送至本機後端 `127.0.0.1:8000`）。
* *(註：若先前曾在同一個瀏覽器開過 Mock 模式，新版 `src/main.ts` 會自動解除殘留的 `mockServiceWorker`；重新整理一次即可正常寫入真實資料庫。)*

---

### 模式 B：只看前端（免裝 Python／免開後端，純瀏覽器展示用）

如果只需要快速看畫面或做簡報截圖，可不開後端，直接啟動 MSW Mock 模式：
```bash
cd frontend
npm install
npm run dev:mock        # 打開 http://localhost:5173/
```
* Mock 模式資料存在瀏覽器記憶體中，**重新整理頁面會還原**。

---

### 模式 C：免費雲端常駐部署（Render 一鍵部署，24 小時固定網址）

專案根目錄已提供單體同源部署設定檔（`Dockerfile` 與 `render.yaml`），由 FastAPI 同網域提供建置後的前端與真實 SQLite 資料庫：
1. 以組上 GitHub 帳號登入 [Render](https://render.com/)。
2. 點右上角 **+ New → Blueprint**，選擇本倉庫 `specialsubject0x0-web/NP`，分支選 `feature/frontend-redesign`。
3. 確認偵測到 `daily-collect-shop`（Free 方案）後點 **Apply**，等待約 3～5 分鐘即取得永久 HTTPS 網址。

---

## 二、示範帳號與優惠碼

* **一般會員帳號**：`demo@example.com` ／ `demo12345`
* **管理員帳號**：`admin@example.com` ／ `admin12345`（登入後可進入頁首「後台」）
* **測試優惠碼**：
  * `WELCOME100`：滿 NT$500 折 NT$100
  * `SAVE10`：全館 9 折（最高折 NT$200）
  * `EXPIRED50`：已過期（測試錯誤提示用）

---

## 三、前端改版亮點摘要（Before／After）

1. **原創品牌與配色**：更名為「**日常拾集（Little Days Market）**」，採用「杉木深綠 × 暖麻米白 × 陶土赤褐」配色系統，避免與常見大型電商撞風格。
2. **16 件商品實拍圖**：取代原本單字色塊，本機存放於 `frontend/public/images/products/`，完整出處與授權紀錄見 `docs/image-sources.md`。
3. **電商互動升級**：置頂頁首＋公告列、卡片快速加購（加入後原地變 `− 已加 N 件 +` 並鎖定庫存上限）、全站 Toast、首頁優惠碼一鍵複製、購物車滿千免運進度條、結帳三步驟條、商品頁麵包屑與同分類推薦、篩選一鍵清除與載入骨架屏。
4. **雙語切換（`EN / 繁中`）**：頁首右上角可即時切換全站英文介面（含 16 件商品、4 大分類與 14 題 FAQ），方便英文簡報 Demo，且不改動後端 API 契約。
5. **離線兩層式客服小幫手與升級版 `/faq`**：共用 5 大分類 × 14 題題庫（`frontend/src/content/faqData.ts`），免外部 AI API Key，支援關鍵字搜尋與 Demo 模擬工單。

---

## 四、自動化檢查指令（與 CI 相同）

```bash
# 後端檢查
cd backend && uv run ruff check . && uv run mypy app && uv run pytest --cov=app --cov-branch --cov-fail-under=80

# 前端檢查
cd frontend && npm run lint && npm run typecheck && npm run test && npm run build
```

---

## 五、重要文件導覽

* `docs/frontend-changes.md`：前端手動修改紀錄表（Before／After）
* `docs/image-sources.md`：16 件商品圖片出處與授權總表
* `docs/presentation/demo-script.md`：4 分鐘現場 Demo 劇本與改版對照表
* `docs/presentation/presentation-brief.md`：老師簡報大綱與內容規劃
* `docs/presentation/results-log.md`：Sprint 數據與簡報素材紀錄
* `docs/decisions.md`：架構決策與待確認假設
* `docs/regulations/business-rules.md`：業務規則 R-01～R-18
* `docs/code-guide.md`：程式碼導覽
* `handoff.md`：交接進度
