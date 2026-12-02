
# Task Management API – Project Report

## 1. Introduction

For this assignment, I developed a Task Management API using Node.js and Express.js.

The purpose of this project is to create a backend system where users can manage their tasks. The API provides options to add new tasks, view existing tasks, update task details, and delete tasks.

The project uses in-memory storage instead of a database, as mentioned in the assignment.

## 2. Technologies Used

I used the following technologies while building this project:

- **Node.js:** Used to run the backend application.
- **Express.js:** Used to create API routes and handle HTTP requests.
- **JavaScript:** Used to write the application logic.
- **Supertest:** Used to test the API endpoints.
- **Node.js Test Runner:** Used to run automated tests.

## 3. How I Built the Project

I divided the project into different folders to keep the code organized.

### Routes

The routes folder contains the API endpoints. It connects each HTTP request to the correct controller function.

### Controllers

The controller folder contains the main logic for creating, retrieving, updating, and deleting tasks. It also handles input validation and additional features.

### Data Storage

The data folder contains the task storage logic. I used a JavaScript array to store tasks in memory.

Each task receives an automatically generated ID when it is created.

### Middleware

The middleware folder contains error-handling logic. It helps return proper error responses when something goes wrong.

### Server and App Files

The app file configures Express and connects the routes and middleware.

The server file starts the application on port 5000.

## 4. API Operations

I implemented five main API operations:

1. **Create Task:** Adds a new task after checking the required information.
2. **View All Tasks:** Returns the list of available tasks.
3. **View Single Task:** Finds and returns a task using its ID.
4. **Update Task:** Changes the details of an existing task.
5. **Delete Task:** Removes a task using its ID.

These operations cover the basic CRUD functionality.

## 5. Additional Features

Apart from the required operations, I also added some extra features.

- **Pagination:** Displays tasks in smaller groups.
- **Sorting:** Arranges tasks by selected fields in ascending or descending order.
- **Filtering:** Shows only completed or pending tasks.
- **Searching:** Finds tasks using words in their title or description.

These features make it easier to work with a larger list of tasks.

## 6. Input Validation and Error Handling

I added validation to make sure that users provide the required information.

For example, a task must have a title and description. Both fields must contain non-empty text.

I also check that the completed field contains a true or false value.

The API returns suitable status codes for different situations:

- 200 for successful operations.
- 201 when a task is created.
- 400 when the request contains invalid information.
- 404 when a task or route is not found.
- 500 when an unexpected server error occurs.

I also added handling for invalid JSON requests.

## 7. Testing

I tested the API using PowerShell and automated tests.

For automated testing, I used Supertest along with the built-in Node.js test runner.

The tests cover:

- Creating tasks.
- Getting all tasks.
- Getting a task by ID.
- Updating tasks.
- Deleting tasks.
- Checking invalid inputs.
- Testing pagination, sorting, filtering, and searching.
- Checking unknown routes.
- Checking invalid JSON requests.

The final automated test result was:

**19 tests passed and 0 tests failed.**

## 8. Approach and Logic

I kept the application divided into separate files so that each part has its own responsibility.

The routes handle incoming requests, the controllers process the requests, and the data storage file manages the tasks.

For finding a task, I used JavaScript array methods such as `find()`.

For deleting a task, I used `findIndex()` to locate it and `splice()` to remove it.

For searching and filtering, I used `filter()`.

For sorting, I used `sort()`.

For pagination, I used `slice()` to return only the tasks needed for the requested page.

This approach keeps the implementation simple and easy to understand.

## 9. Limitations

The project currently stores tasks in memory. Because of this, all task information is lost when the server restarts.

This is acceptable for the current assignment because it specifically requires in-memory storage.

## 10. Conclusion

Through this assignment, I gained practical experience in building REST APIs using Node.js and Express.js.

I implemented the main CRUD operations, added input validation and error handling, and also worked on additional features such as pagination, sorting, filtering, and searching.

I also learned how to test API endpoints using automated tests and organize a backend project into separate files and folders.
