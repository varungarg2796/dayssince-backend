FROM node:22-bookworm-slim
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl \
    && rm -rf /var/lib/apt/lists/*

COPY . .
RUN npm ci --legacy-peer-deps --no-audit --no-fund \
    && npx prisma generate \
    && npm run build \
    && npm cache clean --force

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
