FROM node:18-alpine

WORKDIR /taskservice

COPY package.json package-lock.json .
RUN npm i

COPY . .

EXPOSE 3000

CMD ["npm", "start"]