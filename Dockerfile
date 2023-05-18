FROM node:19-alpine
WORKDIR /usr/src/backend
COPY package.json .
COPY yarn.lock .
RUN yarn install
COPY . .
EXPOSE 3000
CMD ["yarn", "start:prod"]