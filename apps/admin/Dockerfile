FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# ── Install deps ─────────────────────────────────────────────────────────────
FROM base AS deps
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* .npmrc* ./
COPY apps/admin/package.json                      apps/admin/
COPY packages/toolkit/ui-kit/package.json         packages/toolkit/ui-kit/
RUN pnpm install --frozen-lockfile

# ── Build ────────────────────────────────────────────────────────────────────
FROM base AS builder
WORKDIR /app
COPY pnpm-workspace.yaml package.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY tsconfig.base.json ./
COPY packages/toolkit/ui-kit/ ./packages/toolkit/ui-kit/
COPY apps/admin/ ./apps/admin/

ENV NEXT_TELEMETRY_DISABLED=1
RUN mkdir -p apps/admin/public
RUN pnpm --filter @print-farm/admin build

# ── Runtime ──────────────────────────────────────────────────────────────────
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Next.js standalone output: server.js lands at the root of the standalone dir,
# not nested. Static/public must match where server.js expects them.
COPY --from=builder /app/apps/admin/.next/standalone    ./
COPY --from=builder /app/apps/admin/.next/static        ./apps/admin/.next/static
COPY --from=builder /app/apps/admin/public              ./apps/admin/public

EXPOSE 3001
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"
CMD ["node", "apps/admin/server.js"]
