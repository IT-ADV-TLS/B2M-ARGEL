// Document the Backend part of the application
# Backend Documentation
This document provides an overview of the backend part of the application, including its structure, dependencies, and how to run it.
## Project Structure
The backend is structured as a Maven project with the following key directories:
- `src/main/java`: Contains the Java source code for the application.
- `src/main/resources`: Contains configuration files and static resources.
- `src/test/java`: Contains test classes for the application.
- `pom.xml`: The Maven Project Object Model file that defines the project dependencies and build configuration.
- `README.md`: This file, providing an overview of the project.
- `HELP.md`: Contains additional help and documentation for the project.
- `.gitignore`: Specifies files and directories that should be ignored by Git.
- `.mvn`: Contains Maven wrapper files to ensure consistent Maven versions across different environments.
- `.mvn/wrapper`: Contains the Maven wrapper JAR and properties files.

## Prerequisites
To run the backend application, you need to have the following prerequisites installed:
- **Java Development Kit (JDK)**: Version 17 or higher.
- **Apache Maven**: Version 3.6.3 or higher.
- **Microsoft SQL Server**: A running instance of Microsoft SQL Server for the database.
- **Git**: For version control and cloning the repository.
- **IDE**: An Integrated Development Environment (IDE) like IntelliJ IDEA or Eclipse for development and debugging.
- **Postman or cURL**: For testing the RESTful APIs.
- **Docker** (optional): If you want to run the application in a containerized environment.

## Dependencies
The project uses several key dependencies defined in the `pom.xml` file:
- **Spring Boot**: The core framework for building the application.
- **Spring Data JPA**: For data access and persistence.
- **Spring Web**: For building RESTful web services.
- **Spring Security**: For securing the application.
- **Microsoft SQL Server JDBC Driver**: For connecting to a Microsoft SQL Server database.
- **Micrometer**: For application metrics and monitoring.
- **Lombok**: For reducing boilerplate code in Java classes.

## Running the Application
To run the backend application, follow these steps:
- Open a terminal and navigate to the root directory of the project.
- Run the following command to build the project and start the application:
```bash
mvn clean spring-boot:run
```
- Alternatively, you can build a JAR file and run it:
```bash
mvn clean package
java -jar target/your-application-name.jar
```
- Ensure that your Microsoft SQL Server is running and the database connection properties are correctly configured in `src/main/resources/application.properties`.
- You can access the application at `http://localhost:8080` by default.





