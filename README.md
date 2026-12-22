# TaskFlow API

## Project Description

TaskFlow API is a beginner-friendly Node.js project that establishes the foundation of a task management API. It uses Node.js's built-in HTTP module to handle requests and return JSON responses.

## Technologies Used

- Node.js v26.13.1
- npm v11.20.0
- JavaScript (ES Modules)
- Node.js HTTP module
- Git and GitHub
- Postman

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies if required:

```bash
npm install
```

## Running the Server

Start the server normally:

```bash
npm start
```

Start the server in development mode with automatic restarting:

```bash
npm run dev
```

The server runs at:

http://localhost:3000

## Available Routes

| Method | Endpoint | Description         | Status |
| ------ | -------- | ------------------- | ------ |
| GET    | /        | Welcome message     | 200    |
| GET    | /health  | Server health check | 200    |
| GET    | /unknown | Unknown routes      | 404    |

## Fetch Script

Run the following command to retrieve sample task data from JSONPlaceholder:

```bash
node week1/labs/fetch-todos.js
```

## Environment Requirements

- Node.js version 18 or higher.
- npm package manager.
- Internet connection for the Fetch script.
- Postman for API testing.

## Author

TaskFlow API - Week 01 Assignment.