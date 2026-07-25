# Task API

A simple RESTful Task Management API built with **Node.js**, **Express.js**, and **MySQL**. The API supports CRUD operations for managing tasks and includes interactive API documentation using Swagger UI.

## Features

- Create, Read, Update, and Delete tasks
- MySQL database integration
- Swagger API documentation
- Environment variables with dotenv

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- Swagger UI Express
- dotenv

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/kheta-builds/Task-API.git
cd Task-API
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file

```env
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=your_username
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=taskapi
PORT=3000
```

4. Start the server

```bash
node app.js
```

## API Endpoints

| Method | Endpoint |
|--------|----------|
| GET | `/tasks` |
| GET | `/tasks/:id` |
| POST | `/tasks` |
| PUT | `/tasks/:id` |
| DELETE | `/tasks/:id` |

## API Documentation

Swagger UI:

```
http://localhost:3000/docs
```

## Author

**Vukheta Success Ngobeni**

GitHub: https://github.com/kheta-builds