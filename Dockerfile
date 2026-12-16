FROM node:26-alpine

WORKDIR /index

COPY package.json package-lock.json ./

RUN npm ci

COPY ./src ./src

EXPOSE 8080

CMD ["npm", "start"]