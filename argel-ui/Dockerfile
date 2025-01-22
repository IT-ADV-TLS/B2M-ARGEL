# Angular 17 app dockerfile
# Build image
FROM node:20.5.0-alpine as build
WORKDIR /app
COPY . .
RUN npm install -g @angular/cli
RUN npm install
RUN npm run build

# Run image
FROM nginx:alpine
COPY --from=build /app/dist/Argel /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

