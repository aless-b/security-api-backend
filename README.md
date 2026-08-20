# API Key Authentication Anti-Pattern - Backend

This project demonstrates a simple **API Key Verification Pattern** using Node.js and Express for an educational security exercise.

---

## 📁 Repository Structure

```text
api-key-backend/
├── src/
│   ├── middleware/
│   │   └── auth.js       # x-api-key verification middleware
│   └── server.js         # Express server & route definitions
├── .env                  # Environment variables (PORT, API_KEY)
├── .env.example          # Template environment file
├── .gitignore            # Git ignore rules (node_modules, .env)
├── package.json          # Dependencies & npm scripts
├── test-api.js           # Automated test suite
└── README.md             # Backend documentation
```

---

## 🏗️ Architecture & Flow

```text
Client
   |
   | x-api-key: SECRET
   v
+----------------+
|     Backend    |
|                |
| Check header   |
|       |        |
|       v        |
| Compare key    |
+----------------+
```

```text
Does the request contain x-api-key?
        |
        +-- No --> 401 Unauthorized
        |
        +-- Yes
              |
              v
       Is the value correct?
              |
         +----+----+
         |         |
        No        Yes
         |         |
        401       200 OK Response
```

---

## 📍 Endpoints

| Method | Endpoint    | Auth Header Required        | Success Status | Description                        |
| ------ | ----------- | --------------------------- | -------------- | ---------------------------------- |
| `GET`  | `/health`   | ❌ None                     | `200 OK`       | Health check status                |
| `GET`  | `/api/data` | ✅ `x-api-key: <api-key>`   | `200 OK`       | Returns static JSON protected data |
| `POST` | `/api/data` | ✅ `x-api-key: <api-key>`   | `200 OK`       | Returns POST confirmation message  |

---

## 🚀 Getting Started

### 1. Installation

Install dependencies (`express` and `dotenv`):

```bash
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env` or edit `.env` directly:

```env
PORT=3000
API_KEY=SECRET_EDUCATIONAL_KEY_12345
```

### 3. Running the Server

Start the API server:

```bash
npm start
```

### 4. Running Automated Tests

Run the included verification suite:

```bash
npm test
```

---

## 🧪 Testing Endpoints with cURL

### 1. Health Endpoint (Public)

```bash
curl -i http://localhost:3000/health
```
**Response (200 OK):**
```json
{
  "status": "ok"
}
```

### 2. Protected GET Endpoint - Missing API Key

```bash
curl -i http://localhost:3000/api/data
```
**Response (401 Unauthorized):**
```json
{
  "error": "Unauthorized: Missing API key",
  "message": "An 'x-api-key' header is required to access this endpoint."
}
```

### 3. Protected GET Endpoint - Valid API Key

```bash
curl -i -H "x-api-key: SECRET_EDUCATIONAL_KEY_12345" http://localhost:3000/api/data
```
**Response (200 OK):**
```json
{
  "message": "Protected data",
  "course": "Security Exercise",
  "status": "success"
}
```

### 4. Protected POST Endpoint - Valid API Key

```bash
curl -i -X POST -H "x-api-key: SECRET_EDUCATIONAL_KEY_12345" http://localhost:3000/api/data
```
**Response (200 OK):**
```json
{
  "message": "POST received"
}
```
