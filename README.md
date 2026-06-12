# AI Query Engine 🚀

A production-ready full-stack application that converts **natural language questions** into SQL queries using **Google Gemini 2.0**, executes them safely against **PostgreSQL**, and displays results in a modern **React dashboard**.

---

## ✨ Features

- 🧠 **Natural Language → SQL** via Google Gemini 2.0 Flash
- 🛡️ **SQL Safety Validation** — only SELECT queries allowed
- ⚡ **Dynamic Query Execution** — supports any column count/type
- 💡 **Business Explanation** — AI-generated plain-English summary
- 🌙 **Dark Mode Dashboard** — modern SaaS UI built with Tailwind CSS
- 📊 **Interactive Results Table** — with status badges, number formatting
- 📝 **Swagger UI** at `/swagger-ui.html`
- 🐳 **Docker Compose** — single command to run everything

---

## 🏗️ Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Backend   | Java 21, Spring Boot 3.2, Maven         |
| Frontend  | React 18, TypeScript, Vite, Tailwind    |
| Database  | PostgreSQL 16                           |
| AI        | Google Gemini 2.0 Flash API             |
| Deploy    | Docker, Docker Compose, Render          |

---

## 📁 Project Structure

```
ai-query-engine/
├── backend/
│   ├── src/main/java/com/aiquery/
│   │   ├── AiQueryEngineApplication.java
│   │   ├── config/
│   │   │   ├── OpenApiConfig.java
│   │   │   └── WebClientConfig.java
│   │   ├── controller/
│   │   │   └── QueryController.java
│   │   ├── dto/
│   │   │   ├── QuestionRequest.java
│   │   │   ├── QueryResultResponse.java
│   │   │   ├── ApiErrorResponse.java
│   │   │   └── HealthResponse.java
│   │   ├── entity/
│   │   │   ├── Customer.java
│   │   │   └── Order.java
│   │   ├── exception/
│   │   │   ├── GlobalExceptionHandler.java
│   │   │   ├── GeminiServiceException.java
│   │   │   ├── QueryExecutionException.java
│   │   │   └── UnsafeSqlException.java
│   │   ├── repository/
│   │   │   ├── CustomerRepository.java
│   │   │   └── OrderRepository.java
│   │   ├── service/
│   │   │   ├── GeminiService.java
│   │   │   ├── DynamicQueryService.java
│   │   │   └── QueryOrchestrationService.java
│   │   └── util/
│   │       ├── SqlValidator.java
│   │       └── SchemaDescriptionProvider.java
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── schema.sql
│   │   └── seed.sql
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── QueryInput.tsx
│   │   │   ├── SqlViewer.tsx
│   │   │   ├── ResultsTable.tsx
│   │   │   ├── ExplanationCard.tsx
│   │   │   ├── LoadingSkeleton.tsx
│   │   │   └── ErrorAlert.tsx
│   │   ├── pages/
│   │   │   └── Dashboard.tsx
│   │   ├── hooks/
│   │   │   └── useGenerateQuery.ts
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Quick Start (Docker)

### Prerequisites
- Docker & Docker Compose installed
- Google Gemini API key → [Get one free](https://aistudio.google.com/apikey)

### 1. Clone & configure

```bash
git clone <your-repo>
cd ai-query-engine

cp .env.example .env
# Edit .env and set your GEMINI_API_KEY
```

### 2. Start everything

```bash
docker-compose up --build
```

### 3. Open the app

| Service    | URL                                  |
|------------|--------------------------------------|
| Frontend   | http://localhost:3000                |
| Backend    | http://localhost:8080                |
| Swagger UI | http://localhost:8080/swagger-ui.html|

---

## 🛠️ Local Development (Without Docker)

### Prerequisites
- Java 21+
- Maven 3.9+
- Node.js 20+
- PostgreSQL 16+

### Backend

```bash
cd backend

# Set environment variables
export GEMINI_API_KEY=your-key-here
export DB_URL=jdbc:postgresql://localhost:5432/aiquery
export DB_USERNAME=postgres
export DB_PASSWORD=postgres

# Create the database
psql -U postgres -c "CREATE DATABASE aiquery;"
psql -U postgres -d aiquery -f src/main/resources/schema.sql
psql -U postgres -d aiquery -f src/main/resources/seed.sql

# Run
mvn spring-boot:run
```

Backend starts at **http://localhost:8080**

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure (optional — Vite proxies /api to localhost:8080 by default)
cp .env.example .env.local

# Run
npm run dev
```

Frontend starts at **http://localhost:3000**

---

## 🔌 API Reference

### `POST /api/query`

Convert a natural language question to SQL and return results.

**Request:**
```json
{
  "question": "Show top 5 customers by total revenue"
}
```

**Response:**
```json
{
  "question": "Show top 5 customers by total revenue",
  "sql": "SELECT c.name, SUM(o.amount) AS total_revenue FROM customers c JOIN orders o ON c.id = o.customer_id WHERE o.status = 'completed' GROUP BY c.id, c.name ORDER BY total_revenue DESC LIMIT 5",
  "explanation": "This query joins customers with their completed orders, calculates the total revenue per customer, and returns the top 5 highest-spending customers in descending order.",
  "results": [
    { "name": "Alice Johnson", "total_revenue": 9510.25 }
  ],
  "rowCount": 5,
  "executionTimeMs": 1243
}
```

### `GET /api/health`

```json
{ "status": "UP", "application": "AI Query Engine", "version": "1.0.0" }
```

---

## 📝 Example Questions to Try

| Question | What it does |
|----------|-------------|
| `Show top 5 customers by revenue` | Revenue ranking |
| `Which city generated the highest sales?` | City-level aggregation |
| `List customers who spent more than $1000` | Filtered customer list |
| `What is the average order value by status?` | Status breakdown |
| `How many orders were placed each month?` | Monthly trend |
| `Show all cancelled orders with customer names` | JOIN with filter |
| `Which customers have never placed an order?` | LEFT JOIN / NULL check |

---

## 🛡️ Security

The SQL validator blocks all dangerous keywords:
`DROP, DELETE, UPDATE, INSERT, ALTER, TRUNCATE, CREATE, MERGE, EXECUTE, GRANT, REVOKE`

Only `SELECT` and `WITH ... SELECT` (CTEs) are permitted. Multiple statements are rejected. Comments are stripped before validation.

---

## ☁️ Deployment on Render

### Backend (Web Service)

1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `mvn clean package -DskipTests`
   - **Start Command:** `java -jar target/ai-query-engine-1.0.0.jar`
   - **Environment:** Java 21
4. Add environment variables:
   - `GEMINI_API_KEY` = your key
   - `DB_URL` = your Render PostgreSQL internal URL
   - `DB_USERNAME`, `DB_PASSWORD`

### Database (PostgreSQL)

1. Create a **PostgreSQL** instance on Render
2. Copy the internal connection URL
3. Run schema + seed via Render's PSQL console or a migration tool

### Frontend (Static Site)

1. Create a **Static Site** on Render
2. Configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Add environment variable:
   - `VITE_API_URL` = your backend Render URL (e.g. `https://aiquery-backend.onrender.com`)
4. Add a **Rewrite Rule:** `/*` → `/index.html` (for SPA routing)

---

## 🔧 Configuration Reference

| Variable       | Description                        | Default                              |
|----------------|------------------------------------|--------------------------------------|
| `GEMINI_API_KEY` | Google Gemini API key             | *(required)*                         |
| `DB_URL`        | PostgreSQL JDBC URL               | `jdbc:postgresql://localhost:5432/aiquery` |
| `DB_USERNAME`   | Database username                  | `postgres`                           |
| `DB_PASSWORD`   | Database password                  | `postgres`                           |
| `PORT`          | Backend server port                | `8080`                               |
| `VITE_API_URL`  | Backend base URL for frontend      | *(empty = use nginx proxy)*          |

---

## 📄 License

MIT © AI Query Engine
