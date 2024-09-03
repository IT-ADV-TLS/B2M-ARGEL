# Angular 17 app dockerfile
# Build the app
FROM node:alpine as build
WORKDIR /app
COPY . .
COPY package.json ./
RUN npm install
RUN npm run build
# Stage 2
FROM nginx:1.21.3
COPY --from=build /app/dist/sakai-ng /usr/share/nginx/html
EXPOSE 4200
CMD ["nginx", "-g", "daemon off;"]

