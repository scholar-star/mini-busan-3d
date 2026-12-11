# 별칭 지정
FROM node:24-alpine AS build 
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# build & mjs 파일 실행 - package.json의 scripts에 작성되어있음
RUN npm run build && npm run build-pages && npm run build-data

FROM nginx:alpine
# build에서 데이터를 가지고 온다. 
# app/build -> /usr/share/nginx/html(nginx의 정적 파일 폴더 위치)로 복사
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80

