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
# The ingest writes renditions here; create it so the COPY below holds even for a roster with no images.
RUN mkdir -p data/images && node scripts/build-site.mjs

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
# Image renditions are hash-named and shared by every locale, so they are served from one /img path
# rather than copied into each locale's tree. A Railway volume at IMAGE_ROOT overrides this.
COPY --from=build /app/data/images /srv/img
COPY railway/Caddyfile.single /etc/caddy/Caddyfile
