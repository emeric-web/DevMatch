
## Description

Backend API développé avec [NestJS](https://nestjs.com/), utilisant **Prisma ORM** et **PostgreSQL**.

## Stack

- NestJS (TypeScript)
- Prisma ORM
- PostgreSQL

## Project setup

```bash
npm install
```

## Database setup (Prisma)
```bash
npx prisma init
```

Configurer la base PostgreSQL dans .env :
```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

## Prisma migration
```bash
npx prisma migrate dev --name init
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Prisma Studio
```bash
npx prisma studio
```

## Deployment
Documentation officielle NestJS :
https://docs.nestjs.com/deployment

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```
