# Also used by the Test stage in Jenkins, which runs "npm test" in it.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# The image that runs on the server: only Nginx and the finished pages.
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
# Get security fixes newer than the base image, then run without root.
RUN apk upgrade --no-cache && chown -R nginx /var/cache/nginx /run
USER nginx
