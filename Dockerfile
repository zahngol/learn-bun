FROM oven/bun:latest AS base

ENV PATH="/usr/local/bin/bun:$PATH"

WORKDIR /usr/src/app 

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile --production

COPY . .

EXPOSE 3000

ENTRYPOINT [ "bun", "run", "start-container" ]