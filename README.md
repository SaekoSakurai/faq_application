# FAQ application (local development)

## Requirements

- Node.js and npm
- Java 21

The backend uses the included Maven Wrapper, so a global Maven installation is not needed. The first Maven run downloads Maven and the Java dependencies.

## Start the backend

In a terminal:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The API is available at `http://localhost:8080/api/health` and returns `{"status":"UP"}`. The H2 console is at `http://localhost:8080/h2-console` with JDBC URL `jdbc:h2:mem:faqdb`, user `sa`, and a blank password. The in-memory database is cleared when the backend stops.

## Start the frontend

In a second terminal, from the project root:

```powershell
npm install
npm start
```

Open `http://localhost:3000`. The React page displays the API connection status; webpack proxies `/api` requests to the backend on port 8080.

## Build

From the project root, run `npm run build` for the frontend. From `backend`, run `.\mvnw.cmd package` for the backend JAR.
