FROM grafana/k6:2.4.0
WORKDIR /app
COPY src ./src
COPY assets ./assets
CMD ["run", "src/get-200-status-test.ts"]
