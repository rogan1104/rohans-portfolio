# syntax=docker/dockerfile:1

# ---- Build stage (JDK 21) ----
FROM eclipse-temurin:21-jdk-jammy AS build
WORKDIR /workspace

# Copy Maven wrapper and project descriptor first for better layer caching
COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .

RUN chmod +x mvnw \
    && ./mvnw -B -DskipTests dependency:go-offline

# Copy sources. Local application.properties / .env are excluded by .dockerignore.
COPY src src

# Package a secret-free application.properties from the tracked example
# so Spring loads PORT, pool, and timezone defaults without baking credentials.
RUN cp src/main/resources/application.properties.example \
       src/main/resources/application.properties \
    && ./mvnw -B -DskipTests package \
    && mv target/backendportfolio-*.jar /workspace/app.jar

# ---- Runtime stage (JRE 21) ----
FROM eclipse-temurin:21-jre-jammy AS runtime
WORKDIR /app

RUN groupadd --system spring \
    && useradd --system --gid spring --create-home spring

COPY --from=build /workspace/app.jar /app/app.jar
RUN chown spring:spring /app/app.jar

USER spring:spring

# Render injects PORT. Heap stays conservative for the 512MB free tier.
ENV PORT=10000 \
    JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=50.0 -XX:InitialRAMPercentage=25.0 -XX:MaxMetaspaceSize=128m -Xss512k -XX:+ExitOnOutOfMemoryError"

EXPOSE 10000

ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -Dserver.address=0.0.0.0 -Dserver.port=${PORT} -jar /app/app.jar"]
