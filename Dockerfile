# EPR public website. Pages are rendered on the server and refreshed from the API.
#   docker build --build-arg NEXT_PUBLIC_EPR_API_URL=https://app.example.rw/api \
#                --build-arg NEXT_PUBLIC_SITE_URL=https://www.example.rw -t epr-site .
# At run time EPR_API_URL may point at the API inside the server network (http://api:4000/api).

FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
ARG NEXT_PUBLIC_EPR_API_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_ADMIN_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN test -n "$NEXT_PUBLIC_EPR_API_URL" -a -n "$NEXT_PUBLIC_SITE_URL" || (echo "Set NEXT_PUBLIC_EPR_API_URL and NEXT_PUBLIC_SITE_URL" && exit 1)
RUN npm run build

FROM node:20-alpine
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
RUN apk add --no-cache tini
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "server.js"]
