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
osumare-backend-assignment/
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
│   ├── API_DOCUMENTATION.md
│   └── PROJECT_REPORT.md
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
git clone https://github.com/rahul00998877/osumare-backend-assignment.git
```

Move into the project folder:

```