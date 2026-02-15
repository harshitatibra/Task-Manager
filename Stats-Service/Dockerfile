FROM node:18-alpine

WORKDIR /stats

COPY package.json package-lock.json .
RUN npm i

COPY . .

EXPOSE 5000

CMD ["node", "src/index.js"]