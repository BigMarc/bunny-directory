# Single Railway service: build the Astro site, serve the merged tree with Caddy.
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
ARG ORG_ADDRESS
# Required with ORG_ADDRESS for a public build (packages/core/site/organization.ts).
ARG CREATOR_RELATIONSHIP
ARG AUTHOR_NAME
ARG CONTACT_EMAIL
ARG SEZNAM_WMT_CODE
ARG BUILD_DATE
ARG LOCALES
# Also read by Caddy at run time. Anything but "all" builds every page as noindex with an empty sitemap.
ARG X_ROBOTS_TAG
# The build pulls the roster itself (scripts/build-site.mjs), so the ingest's inputs are build inputs.
ARG SOURCE_HOPPYBUNNY_REPO
ARG SOURCE_HOPPYBUNNY_TOKEN
ARG SOURCE_CHECKMYGIRLS_API
ARG SOURCE_CHECKMYGIRLS_TOKEN
ARG ADULT_VERIFICATION_SOURCE
ARG SNAPSHOT_BUCKET_URL
ARG SNAPSHOT_BUCKET_KEY
RUN node scripts/build-site.mjs

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
# dist/img already holds the visible primary renditions (scripts/build-site.mjs). The raw cache in data/images
# (other renditions, manifest.json with source URLs) stays in the build stage.
COPY railway/Caddyfile.single /etc/caddy/Caddyfile
