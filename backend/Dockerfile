FROM node:20-alpine

# Adicione esta linha para instalar o curl
RUN apk add --no-cache curl

WORKDIR /app

COPY package*.json ./
RUN npm ci --legacy-peer-deps --omit=dev

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
