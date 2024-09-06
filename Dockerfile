# spring boot app dockerfile
# Build the app
FROM maven:3.8.4 as build
WORKDIR /app
COPY . .
RUN mvn clean install -DskipTests
# Serve the app
FROM openjdk:17
COPY --from=build /app/target/**.war /app/argel.war
EXPOSE 8080
CMD ["java", "-jar", "/app/argel.war", "--spring.profiles.active=prod"]

