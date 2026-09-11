# Single Railway service: build six Astro locales, serve the merged tree with Caddy.
# Railway passes service variables to a Dockerfile build as build args, so anything the
# Astro build reads from env has to be declared here to survive into the image.
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile

ARG SITE_URL
ARG FIXTURES
ARG INDEXNOW_KEY
ARG IMAGE_BASE_URL
ARG ORG_NAME
ARG ORG_URL
ARG ORG_SAME_AS
ARG AUTHOR_NAME
ARG CONTACT_EMAIL
ARG SEZNAM_WMT_CODE
ARG BUILD_DATE
RUN node scripts/build-site.mjs

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
COPY railway/Caddyfile.single /etc/caddy/Caddyfile
