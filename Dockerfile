# spring boot app dockerfile
# Build the app
FROM maven:3.8.4-eclipse-temurin-17-alpine as build
WORKDIR /app
COPY . .
RUN mvn clean install -DskipTests
# Serve the app
FROM eclipse-temurin:17-jre-alpine
COPY --from=build /app/target/**.war /app/argel.war
EXPOSE 8181
CMD ["java", "-jar", "/app/argel.war", "--spring.profiles.active=prod"]

