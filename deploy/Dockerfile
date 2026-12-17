FROM node:24-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS frontend
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY index.html vite.config.js ./
COPY design-system/digital-saathi/tokens.css ./design-system/digital-saathi/
COPY src ./src
COPY public ./public
RUN VITE_API_BASE_URL=/api npm run build

FROM caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0 AS web
RUN apk upgrade --no-cache
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=frontend /app/dist /srv
HEALTHCHECK --interval=10s --timeout=4s --start-period=20s --retries=3 CMD test -s /srv/index.html && wget -qO /dev/null http://127.0.0.1:2019/config/

FROM node:24-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS api
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get upgrade -y --no-install-recommends \
    && apt-get install -y --no-install-recommends python3-venv ffmpeg libgomp1 ca-certificates \
    && python3 -m venv /opt/voice \
    && /opt/voice/bin/pip install --no-cache-dir --only-binary=:all: numpy==2.2.6 onnxruntime==1.22.1 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app/backend
COPY backend/package*.json ./
# Remove build tools and their bundled dependencies from the runtime filesystem.
RUN npm ci --omit=dev \
    && /opt/voice/bin/pip uninstall -y setuptools pip \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx /root/.npm
COPY backend/server.js ./
COPY backend/src ./src
WORKDIR /app
COPY package.json ./
COPY src/data/articles.js ./src/data/
COPY src/utils/chatNarration.js src/utils/gujaratiSpeech.json ./src/utils/
COPY scripts/narration/render.py scripts/narration/speak_reply.py ./scripts/narration/
USER node
HEALTHCHECK --interval=10s --timeout=5s --start-period=45s --retries=3 CMD ["node","-e","fetch('http://127.0.0.1:5000/api/health').then(r=>r.json()).then(j=>process.exit(j.ok && j.database==='postgres' ? 0 : 1)).catch(()=>process.exit(1))"]
CMD ["node", "backend/server.js"]
