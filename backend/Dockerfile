FROM node:19-alpine
WORKDIR /app
COPY package.json .
COPY yarn.lock .
RUN yarn install --production
COPY . .
EXPOSE 3000
CMD ["yarn", "start:prod"]