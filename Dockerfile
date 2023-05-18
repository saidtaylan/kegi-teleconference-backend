FROM node:19-alpine As development
WORKDIR /usr/src/kegi-nest
COPY package.json .
COPY yarn.lock .
RUN yarn install
COPY . .
EXPOSE 3000
CMD ["yarn", "start:dev"]