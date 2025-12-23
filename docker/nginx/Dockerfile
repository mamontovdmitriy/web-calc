FROM node:21-alpine AS builder

WORKDIR /app

COPY ./package.json ./package-lock.json ./
RUN npm install

COPY ./ ./
RUN npm run build


FROM nginx:stable-alpine

RUN apk add --no-cache curl

COPY ./docker/nginx/conf.d /etc/nginx/conf.d

CMD ["nginx", "-g", "daemon off;"]

WORKDIR /app

COPY --from=builder /app/dist ./public

EXPOSE 80

HEALTHCHECK --interval=5s --timeout=3s --start-period=1s CMD curl --fail http://127.0.0.1/health || exit 1
