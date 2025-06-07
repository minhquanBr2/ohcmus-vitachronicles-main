# Base Stage
FROM node:18-alpine AS base

# Build Stage
FROM base as build

WORKDIR /app
COPY . .
RUN yarn install
RUN yarn build
RUN rm -rf node_modules src .next/cache
RUN yarn install --production

# Ready files Stage
FROM base as ready-files

WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/public ./public
COPY --from=build /app/.next ./.next
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/next.config.mjs ./next.config.mjs

# Runner Stage
FROM base as runner

WORKDIR /app
COPY --from=ready-files /app/ .

EXPOSE 3000
CMD ["yarn", "start"]