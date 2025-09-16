# Text File Statistics Analyzer

A full-stack web application that allows users to upload large text files and view detailed statistics about the content. The application is built with a focus on robustness, security, and scalability, featuring a streaming-capable Node.js backend and a modern React frontend.

---

## Features

- **File Upload:** A simple interface to upload `.txt` files.
- **Large File Support:** Efficiently processes multi-gigabyte files without crashing the server by using Node.js streams.
- **Comprehensive Statistics:** Calculates:
  - Total word count
  - Total letter count
  - Total symbol count
  - Top 3 most common words
  - Top 3 most common letters
- **Real-time Progress:** Shows the file upload progress for a better user experience.
- **Production-Ready Backend:** Includes security middleware, rate limiting, structured logging, and global error handling.

---

## Tech Stack

### Backend

- **Runtime:** Node.js
- **Framework:** Express.js
- **File Handling:** Multer (for handling `multipart/form-data`)
- **Security:** Helmet, CORS, Express Rate Limit
- **Observability:** Winston (for structured logging), Prom-client (for Prometheus metrics)
- **Development:** Nodemon (for hot-reloading)

### Frontend

- **Library:** React
- **State Management:** React Hooks (`useState`)
- **API Client:** Axios
- **Styling:** Plain CSS

---

## Project Structure

The project uses a monorepo structure to manage the client and server code together.

```bash
text-stats-app/
├── client/         # React Frontend
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── pages/
│   └── package.json
├── server/         # Node.js Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── uploads/      # Ignored by Git
│   ├── .env
│   ├── .gitignore
│   └── package.json
├── .gitignore
├── package.json    # Root package.json to run both
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/jayantc20/text-app-stat
   cd text-stats-app
   ```

2. **Install all dependencies** for the root, server, and client projects with a single command:

   ```bash
   npm run install-all
   ```

3. **Configure Environment Variables:**
   In the `server/` directory, create a `.env` file by copying the example:

   ```bash
   cp server/.env.example server/.env
   ```

   In the `client/` directory, create a `.env` file by copying the example:

   ```bash
   cp client/.env.example client/.env
   ```

### Running the Application

Start both the React client and the Node.js server concurrently from the root directory:

```bash
npm start
```

- The React frontend will be available at **`http://127.0.0.1:3000`**.
- The Node.js backend will be running at **`http://localhost:3001`**.

---

## Design & Architectural Choices

This project was built with production readiness in mind, leading to several key architectural decisions:

- **Backend Architecture (Route-Controller-Service):** The backend follows a strict separation of concerns.

  - `Routes` define the API endpoints.
  - `Controllers` handle the request and response lifecycle.
  - `Services` contain the core business logic (text analysis), making the code modular, reusable, and easy to test.

- **Large File Handling (Streaming):** To handle large files without consuming excessive memory, the backend uses **Node.js Streams**. Instead of loading the entire file into RAM, the file is read and processed line-by-line. This ensures that the server's memory footprint remains low and constant, whether the uploaded file is 1 KB or 1 GB.

- **Security:** Security is implemented in layers:

  - **`helmet`:** Sets crucial security-related HTTP headers to protect against common attacks like XSS and click-jacking. It is specifically configured to work with the CORS policy.
  - **`cors`:** Enforces a strict Cross-Origin Resource Sharing policy, ensuring only the designated frontend can access the API.
  - **`express-rate-limit`:** Protects against brute-force and denial-of-service attacks by limiting the number of requests per IP.

- **Frontend Architecture:** The frontend is organized for maintainability:

  - **Component-Based:** The UI is broken down into small, logical components.
  - **Custom Hooks (`useFileAnalytics`):** All state management and API call logic is encapsulated within a custom hook. This keeps the page components clean and focused on rendering UI.
  - **Centralized API Client:** All API communication is handled through a pre-configured `axios` instance, making it easy to manage base URLs and headers.

- **Robustness & Observability:**

  - **Graceful Shutdown:** The server has global error handlers for `unhandledRejection` and `uncaughtException`. In the event of a critical, unknown error, it logs the error and shuts down cleanly, relying on a process manager (like PM2 or Docker) to restart it in a healthy state.
  - **Structured Logging:** **Winston** is used for JSON-formatted logs, which can be easily ingested by log management systems. Logs are output to `error.log` and `combined.log`.
  - **Metrics:** The server exposes a `/metrics` endpoint with Prometheus-compatible metrics for monitoring request latency, error rates, and resource usage.

## Future Optimizations

While the current application is robust, several advanced optimizations could be implemented for a large-scale production environment.

- **Worker Threads:** The CPU-intensive file analysis could be moved to a Node.js worker thread. This would prevent the main event loop from being blocked during heavy processing, improving concurrency.

- **Caching Layer:** An in-memory cache or an external service like Redis could be implemented. By hashing file contents, the results of previously analyzed files could be cached, providing near-instantaneous responses for repeated uploads.

- **Containerization:** The application could be containerized using Docker to guarantee a consistent and reproducible environment for scalable deployments.
