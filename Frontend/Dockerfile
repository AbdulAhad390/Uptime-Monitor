FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173
RUN chmod +x vite.config.js
CMD ["npm", "run", "dev"]
