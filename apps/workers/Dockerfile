# ---------------- Base ----------------
FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable

# ---------------- Dependencies ----------------
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY packages ./packages
COPY apps/workers ./apps/workers
RUN pnpm install --frozen-lockfile

# ---------------- Build ----------------
FROM deps AS build
RUN pnpm turbo run build --filter=workers

# ---------------- Runtime ----------------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/apps/workers/dist ./dist
COPY --from=build /app/apps/workers/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules

CMD ["node", "dist/index.js"]
