FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# ── Install all deps ─────────────────────────────────────────────────────────
FROM base AS deps
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* .npmrc* ./
COPY packages/shared/types/package.json       packages/shared/types/
COPY packages/shared/validators/package.json  packages/shared/validators/
COPY packages/shared/db/package.json          packages/shared/db/
COPY packages/shared/trpc/package.json        packages/shared/trpc/
COPY services/trpc-gateway/package.json       services/trpc-gateway/
RUN pnpm install --frozen-lockfile

# ── Runtime ──────────────────────────────────────────────────────────────────
FROM base AS runner
WORKDIR /app

# pnpm workspace manifests needed so `pnpm exec` can resolve binaries
COPY pnpm-workspace.yaml package.json ./
COPY --from=deps /app/node_modules    ./node_modules

COPY tsconfig.base.json               ./
COPY packages/                        ./packages/
COPY services/trpc-gateway/           ./services/trpc-gateway/

# Generate Prisma client (pnpm exec finds prisma in db's devDeps via the workspace)
RUN pnpm --filter @print-farm/db exec prisma generate --schema=prisma/schema.prisma

EXPOSE 4000

# At container start: push schema to DB then serve with tsx
# db push syncs schema directly — no migration files needed for initial setup
CMD ["sh", "-c", "pnpm --filter @print-farm/db exec prisma db push --schema=prisma/schema.prisma --accept-data-loss && pnpm --filter @print-farm/trpc-gateway exec tsx src/index.ts"]
