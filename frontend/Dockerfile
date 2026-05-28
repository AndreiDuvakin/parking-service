FROM node:14 AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

COPY . .

RUN npm run build

FROM node:14

WORKDIR /app

RUN npm install -g serve

COPY --from=builder /app/build /app

EXPOSE 3000

CMD ["serve", "-s", ".", "-l", "3000"]
