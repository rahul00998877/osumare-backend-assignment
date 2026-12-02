
# Task Management API

## About the Project

This is a simple Task Management API developed using Node.js and Express.js as part of the Osumare Marketing Solutions internship assignment.

The API allows users to add tasks, view tasks, update task details, and delete tasks. I have also added features like pagination, sorting, filtering, and searching.

The project uses an in-memory array to store task information, so a database is not required.

## Features

- Create a new task.
- View all available tasks.
- View a particular task using its ID.
- Update task details.
- Delete a task.
- Validate task information before saving.
- Search tasks by title or description.
- Filter tasks by completion status.
- Sort tasks in ascending or descending order.
- View tasks using pagination.
- Handle invalid requests and errors.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Supertest
- Node.js built-in test runner

## Project Structure

```text
Osumare-Backend-Assignment/
│
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── data/
│   │   └── taskStore.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── tasks.test.js
│
├── docs/
│   └── API_DOCUMENTATION.md
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Make sure Node.js and npm are installed on your computer.

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project folder:

```bash
cd Osumare-Backend-Assignment
```

Install the required packages:

```bash
npm install
```

## Running the Project

To start the development server:

```bash
npm run dev
```

To start the server normally:

```bash
npm start
```

The API will be available at:

```text
http://localhost:5000
```

## Running Tests

To run the automated test cases:

```bash
npm test
```

The test cases cover the main API operations, input validation, error handling, and additional features.

Current test result: 19 passed, 0 failed.

## API Documentation

For endpoint details, request examples, response examples, and error handling, see:

[API Documentation](docs/API_DOCUMENTATION.md)

## Data Storage

Task information is stored in a JavaScript array. Since the project uses in-memory storage, all tasks are removed when the server is restarted.

## Author

Rahul Sonawane
