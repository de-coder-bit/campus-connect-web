# --- Build stage ---
FROM eclipse-temurin:17-jdk-jammy AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src

RUN apt-get update && apt-get install -y maven && \
    mvn clean package -DskipTests

# --- Run stage ---
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=build /app/target/campus-connect-backend-1.0.0.jar app.jar

EXPOSE 8090
ENTRYPOINT ["java", "-jar", "app.jar"]