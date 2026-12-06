# 單體雲端部署 Dockerfile（適用於 Render 免費方案）
# Stage 1：建置 Vue 3 前端靜態檔
FROM node:22-slim AS frontend-builder
WORKDIR /build/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Stage 2：Python 3.14 + FastAPI + SQLite（同源提供前端與 API，Cookie 與 CSRF 零跨網域問題）
FROM python:3.14-slim
WORKDIR /app/backend

RUN pip install --no-cache-dir uv

COPY backend/pyproject.toml backend/uv.lock backend/alembic.ini ./
COPY backend/app ./app
COPY backend/migrations ./migrations
COPY backend/scripts ./scripts
RUN uv sync --no-dev --frozen

# 放入建置好的前端檔案，由 FastAPI 同源提供
COPY --from=frontend-builder /build/frontend/dist /app/static_frontend

EXPOSE 8000

# 若尚未建立 SQLite 資料庫則先以開發旗標執行 seed 建立示範資料，再以正式環境啟動 uvicorn
CMD ["sh", "-c", "if [ ! -f shop.db ]; then SHOP_ENV=development .venv/bin/python -m scripts.seed; fi && exec .venv/bin/uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'"]
