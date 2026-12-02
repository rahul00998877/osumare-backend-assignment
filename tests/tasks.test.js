
const { describe, it, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../src/app");
const { resetTasks } = require("../src/data/taskStore");

describe("Task Management API", () => {
  // Give every test a clean in-memory task store.
  beforeEach(() => {
    resetTasks();
  });

  describe("GET /tasks", () => {
    it("should return an empty task list initially", async () => {
      const response = await request(app)
        .get("/tasks")
        .expect(200);

      assert.equal(response.body.success, true);
      assert.deepEqual(response.body.data, []);
      assert.equal(response.body.pagination.totalTasks, 0);
    });

    it("should return all created tasks", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Learn Node.js",
          description: "Study Express fundamentals",
        })
        .expect(201);

      const response = await request(app)
        .get("/tasks")
        .expect(200);

      assert.equal(response.body.count, 1);
      assert.equal(response.body.data[0].title, "Learn Node.js");
    });

    it("should support pagination", async () => {
      for (let index = 1; index <= 3; index++) {
        await request(app)
          .post("/tasks")
          .send({
            title: `Task ${index}`,
            description: `Description ${index}`,
          })
          .expect(201);
      }

      const response = await request(app)
        .get("/tasks?page=1&limit=2")
        .expect(200);

      assert.equal(response.body.count, 2);
      assert.equal(response.body.pagination.totalTasks, 3);
      assert.equal(response.body.pagination.totalPages, 2);
      assert.equal(response.body.pagination.hasNextPage, true);
    });

    it("should reject invalid pagination values", async () => {
      const response = await request(app)
        .get("/tasks?page=0&limit=10")
        .expect(400);

      assert.equal(response.body.success, false);
    });

    it("should filter tasks by completion status", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Completed task",
          description: "This task is complete",
          completed: true,
        })
        .expect(201);

      await request(app)
        .post("/tasks")
        .send({
          title: "Pending task",
          description: "This task is pending",
          completed: false,
        })
        .expect(201);

      const response = await request(app)
        .get("/tasks?completed=true")
        .expect(200);

      assert.equal(response.body.count, 1);
      assert.equal(response.body.data[0].title, "Completed task");
    });

    it("should search tasks by title or description", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Learn Express",
          description: "Build REST APIs",
        })
        .expect(201);

      await request(app)
        .post("/tasks")
        .send({
          title: "Study Java",
          description: "Practice programming",
        })
        .expect(201);

      const response = await request(app)
        .get("/tasks?search=express")
        .expect(200);

      assert.equal(response.body.count, 1);
      assert.equal(response.body.data[0].title, "Learn Express");
    });

    it("should sort tasks by title", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Zulu task",
          description: "Second alphabetically",
        })
        .expect(201);

      await request(app)
        .post("/tasks")
        .send({
          title: "Alpha task",
          description: "First alphabetically",
        })
        .expect(201);

      const response = await request(app)
        .get("/tasks?sortBy=title&order=asc")
        .expect(200);

      assert.equal(response.body.data[0].title, "Alpha task");
      assert.equal(response.body.data[1].title, "Zulu task");
    });
  });

  describe("POST /tasks", () => {
    it("should create a task with valid data", async () => {
      const response = await request(app)
        .post("/tasks")
        .send({
          title: "Complete assignment",
          description: "Finish the Osumare backend assignment",
        })
        .expect(201);

      assert.equal(response.body.success, true);
      assert.equal(response.body.data.id, 1);
      assert.equal(response.body.data.completed, false);
    });

    it("should reject missing required fields", async () => {
      const response = await request(app)
        .post("/tasks")
        .send({
          title: "Task without description",
        })
        .expect(400);

      assert.equal(response.body.success, false);
    });

    it("should reject an invalid completed value", async () => {
      const response = await request(app)
        .post("/tasks")
        .send({
          title: "Invalid task",
          description: "Testing invalid completion value",
          completed: "yes",
        })
        .expect(400);

      assert.equal(response.body.success, false);
    });
  });

  describe("GET /tasks/:id", () => {
    it("should return a task when the ID exists", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Find this task",
          description: "Retrieve it using its ID",
        })
        .expect(201);

      const response = await request(app)
        .get("/tasks/1")
        .expect(200);

      assert.equal(response.body.data.id, 1);
      assert.equal(response.body.data.title, "Find this task");
    });

    it("should return 404 when the task does not exist", async () => {
      const response = await request(app)
        .get("/tasks/999")
        .expect(404);

      assert.equal(response.body.success, false);
    });

    it("should reject an invalid task ID", async () => {
      await request(app)
        .get("/tasks/abc")
        .expect(400);
    });
  });

  describe("PUT /tasks/:id", () => {
    it("should update an existing task", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Old title",
          description: "Old description",
        })
        .expect(201);

      const response = await request(app)
        .put("/tasks/1")
        .send({
          title: "Updated title",
          description: "Updated description",
          completed: true,
        })
        .expect(200);

      assert.equal(response.body.data.title, "Updated title");
      assert.equal(response.body.data.completed, true);
    });

    it("should return 404 when updating a missing task", async () => {
      await request(app)
        .put("/tasks/999")
        .send({
          title: "Updated title",
          description: "Updated description",
        })
        .expect(404);
    });
  });

  describe("DELETE /tasks/:id", () => {
    it("should delete an existing task", async () => {
      await request(app)
        .post("/tasks")
        .send({
          title: "Delete this task",
          description: "Test delete functionality",
        })
        .expect(201);

      const response = await request(app)
        .delete("/tasks/1")
        .expect(200);

      assert.equal(response.body.success, true);

      await request(app)
        .get("/tasks/1")
        .expect(404);
    });

    it("should return 404 when deleting a missing task", async () => {
      await request(app)
        .delete("/tasks/999")
        .expect(404);
    });
  });

  describe("Error handling", () => {
    it("should return 404 for an unknown route", async () => {
      const response = await request(app)
        .get("/unknown-route")
        .expect(404);

      assert.equal(response.body.success, false);
      assert.equal(response.body.message, "Route not found.");
    });

    it("should return 400 for malformed JSON", async () => {
      const response = await request(app)
        .post("/tasks")
        .set("Content-Type", "application/json")
        .send('{"title":"Broken JSON",}')
        .expect(400);

      assert.equal(response.body.success, false);
      assert.equal(response.body.message, "Invalid JSON request body.");
    });
  });
});
