# Stage 1: Сборка приложения
FROM node:18-alpine AS builder

WORKDIR /app

# Установка зависимостей
COPY package*.json ./
RUN npm install

# Копируем исходники
COPY . .

# Сборка + экспорт (next export)
RUN npm run build

# Stage 2: Продакшн с Nginx
FROM nginx:alpine

# Копируем сгенерированные static-файлы из stage builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Кастомный конфиг nginx (если есть)
COPY .nginx/nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]


# # Stage 1: Сборка приложения
# FROM node:23-alpine AS builder
# WORKDIR /app
# # Копируем файлы зависимостей и устанавливаем их
# COPY package*.json ./
# RUN npm install
# # Копируем исходный код
# COPY . .
# # Собираем приложение (предполагается, что next.config.ts настроен на static export)
# RUN npm run build

# # Используем базовый образ для Nginx
# FROM nginx:latest

# # Копируем собранные файлы в директорию, откуда nginx будет раздавать статические файлы
# COPY --from=builder /app/dist /usr/share/nginx/html

# # Копируем пользовательский конфигурационный файл nginx
# COPY .nginx/nginx.conf /etc/nginx/nginx.conf

# # Настраиваем открытие порта 80
# EXPOSE 80

# # Запускаем nginx
# CMD ["nginx", "-g", "daemon off;"]



#syntax=docker.io/docker/dockerfile:1

# FROM node:18-alpine AS base

# # Install dependencies only when needed
# FROM base AS deps
# # Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
# RUN apk add --no-cache libc6-compat
# WORKDIR /app

# # Install dependencies based on the preferred package manager
# COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* .npmrc* ./
# RUN \
#   if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
#   elif [ -f package-lock.json ]; then npm ci; \
#   elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm i --frozen-lockfile; \
#   else echo "Lockfile not found." && exit 1; \
#   fi


# # Rebuild the source code only when needed
# FROM base AS builder
# WORKDIR /app
# COPY --from=deps /app/node_modules ./node_modules
# COPY . .

# # Next.js collects completely anonymous telemetry data about general usage.
# # Learn more here: https://nextjs.org/telemetry
# # Uncomment the following line in case you want to disable telemetry during the build.
# # ENV NEXT_TELEMETRY_DISABLED=1

# RUN \
#   if [ -f yarn.lock ]; then yarn run build; \
#   elif [ -f package-lock.json ]; then npm run build; \
#   elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm run build; \
#   else echo "Lockfile not found." && exit 1; \
#   fi

# # Production image, copy all the files and run next
# FROM base AS runner
# WORKDIR /app

# ENV NODE_ENV=production
# # Uncomment the following line in case you want to disable telemetry during runtime.
# # ENV NEXT_TELEMETRY_DISABLED=1

# RUN addgroup --system --gid 1001 nodejs
# RUN adduser --system --uid 1001 nextjs

# COPY --from=builder /app/public ./public

# # Automatically leverage output traces to reduce image size
# # https://nextjs.org/docs/advanced-features/output-file-tracing
# COPY --from=builder --chown=nextjs:nodejs /app/dist/standalone ./
# COPY --from=builder --chown=nextjs:nodejs /app/dist/static ./.next/static

# USER nextjs

# EXPOSE 3000

# ENV PORT=3000

# # server.js is created by next build from the standalone output
# # https://nextjs.org/docs/pages/api-reference/next-config-js/output
# ENV HOSTNAME="0.0.0.0"
# CMD ["node", "server.js"]
