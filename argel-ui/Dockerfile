# Angular 17 app dockerfile
# Build the app
FROM node:20.5.0-alpine

WORKDIR /usr/src/app

COPY . /usr/src/app

RUN npm install -g @angular/cli

RUN npm install

CMD ["ng", "serve","--configuration", "production", "--host", "0.0.0.0"]

