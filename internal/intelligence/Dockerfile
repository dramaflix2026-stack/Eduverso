FROM node:22-alpine
WORKDIR /app
COPY server.mjs studio-famous-catalog.json ./
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node","server.mjs"]
