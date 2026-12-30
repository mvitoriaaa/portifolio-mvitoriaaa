FROM maven:3-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src src
RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre
COPY --from=build /app/target/portfolio-api.jar /app.jar
USER 1000
ENTRYPOINT ["java", "-jar", "/app.jar"]
