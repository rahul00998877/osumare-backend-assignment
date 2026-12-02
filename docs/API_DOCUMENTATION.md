
# Task Management API Documentation

## About the Project

This project is a simple Task Management API built using Node.js and Express.js.

The main purpose of this API is to help users manage their daily tasks. Users can add new tasks, view their tasks, update existing tasks, and delete tasks.

All task information is stored in a JavaScript array. No database is used in this project, as the assignment requires in-memory storage.

## How to Run the Project

First, open the project folder in the terminal and install the required packages:

```bash
npm install
```

To start the project in development mode, run:

```bash
npm run dev
```

The server will start on port 5000.

You can access the API at:

`http://localhost:5000`

## Task Information

Every task contains the following details:

- **id:** A unique number given to each task automatically.
- **title:** The name of the task.
- **description:** A short explanation of the task.
- **completed:** Shows whether the task is completed or not. By default, it is false.
- **createdAt:** The date and time when the task was created.
- **updatedAt:** The date and time when the task was last updated.

## Available API Operations

### 1. View All Tasks

**Method:** GET

**URL:** `http://localhost:5000/tasks`

This API is used to get the list of all available tasks.

It also supports pagination, sorting, filtering, and searching.

### 2. View a Single Task

**Method:** GET

**URL:** `http://localhost:5000/tasks/1`

This API is used to get the details of a particular task. The task ID is added at the end of the URL.

If the task does not exist, the API returns a 404 error.

### 3. Add a New Task

**Method:** POST

**URL:** `http://localhost:5000/tasks`

To add a new task, send the following information in the request body:

```json
{
  "title": "Learn Node.js",
  "description": "Understand the basics of Express.js",
  "completed": false
}
```

The API checks that the title and description are provided and are not empty. If the information is valid, the task is saved and a success response is returned.

### 4. Update a Task

**Method:** PUT

**URL:** `http://localhost:5000/tasks/1`

This API is used to update an existing task.

Example request body:

```json
{
  "title": "Learn Express.js",
  "description": "Practice building REST APIs",
  "completed": true
}
```

The task ID is used to find the task that needs to be updated. If the task is not available, the API returns a 404 error.

### 5. Delete a Task

**Method:** DELETE

**URL:** `http://localhost:5000/tasks/1`

This API deletes the task with the given ID.

If the task is deleted successfully, the API returns a confirmation message. If the task does not exist, it returns a 404 error.

## Additional Features

Along with the basic task operations, I have also added a few extra features.

### Pagination

Pagination helps display tasks in smaller groups instead of showing everything at once.

Example:

`GET /tasks?page=1&limit=5`

Here, page represents the page number and limit represents the number of tasks to display on each page.

### Sorting

Tasks can be arranged in ascending or descending order.

Example:

`GET /tasks?sortBy=title&order=asc`

Tasks can be sorted using their ID, title, creation date, or update date.

### Filtering

Users can view only completed or pending tasks.

To view completed tasks:

`GET /tasks?completed=true`

To view pending tasks:

`GET /tasks?completed=false`

### Searching

Users can search for a task using words from its title or description.

Example:

`GET /tasks?search=node`

The search is not case-sensitive.

## Error Handling

The API handles common errors and returns suitable messages.

- **200:** The request was successful.
- **201:** A new task was created successfully.
- **400:** The request contains invalid information.
- **404:** The requested task or API route was not found.
- **500:** Something unexpected happened on the server.

For example, if the user tries to create a task without a title or description, the API returns a 400 error.

If a user searches for a task ID that does not exist, the API returns a 404 error.

The project also handles invalid JSON and unknown routes.

## Testing

I tested the API using PowerShell requests and automated tests with Supertest.

To run the automated tests, use:

```bash
npm test
```

The tests check whether the API can create, view, update, and delete tasks correctly. They also check input validation, error handling, pagination, sorting, filtering, and searching.

The current automated test result is 19 passed and 0 failed.

## Data Storage

The project uses an in-memory JavaScript array to store tasks.

This means that task information is available while the server is running, but it is lost when the server is restarted. This is expected because the assignment requires in-memory storage instead of a database.

## Conclusion

Through this project, I implemented the basic operations needed to manage tasks using Node.js and Express.js. I also added pagination, sorting, filtering, searching, and error handling to make the API more useful and reliable.
