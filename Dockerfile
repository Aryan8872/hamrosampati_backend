FROM node:20.12.2-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm install -g pm2

RUN chmod +x ./entrypoint.sh

ENTRYPOINT ["./entrypoint.sh"]