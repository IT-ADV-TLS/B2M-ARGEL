# Use a lightweight base image
FROM node:20.5.0-alpine AS build-stage

# Set environment variable to minimize logging
ENV NODE_ENV=production

# Set the working directory
WORKDIR /usr/src/app

# Copy only package-related files first for better caching
COPY package*.json ./

# Install dependencies without dev packages to reduce image size
RUN npm install

# Copy the entire application after installing dependencies
COPY . .

# Build the Angular app for production
RUN npm install -g @angular/cli
RUN ng build

# Serve stage with a smaller runtime image
FROM nginx:alpine

# Copy built Angular app to NGINX directory
COPY --from=build-stage /usr/src/app/dist/Argel /usr/share/nginx/html
COPY /nginx.conf /etc/nginx/conf.d/default.conf
# Expose port 80 for NGINX
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
