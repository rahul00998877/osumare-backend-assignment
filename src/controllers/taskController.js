
const taskStore = require("../data/taskStore");

// GET /tasks - Retrieve tasks with pagination, sorting and filtering.
const getAllTasks = (req, res) => {
  let tasks = [...taskStore.getAllTasks()];

  const {
    page = "1",
    limit = "10",
    sortBy = "createdAt",
    order = "desc",
    completed,
    search,
  } = req.query;

  // Validate pagination parameters.
  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  if (
    !Number.isInteger(pageNumber) ||
    pageNumber < 1 ||
    !Number.isInteger(limitNumber) ||
    limitNumber < 1 ||
    limitNumber > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "Page must be positive and limit must be between 1 and 100.",
    });
  }

  // Validate sorting parameters.
  const allowedSortFields = [
    "id",
    "title",
    "createdAt",
    "updatedAt",
  ];

  if (!allowedSortFields.includes(sortBy)) {
    return res.status(400).json({
      success: false,
      message: `Invalid sortBy value. Allowed values: ${allowedSortFields.join(", ")}.`,
    });
  }

  if (!["asc", "desc"].includes(order)) {
    return res.status(400).json({
      success: false,
      message: "Order must be either asc or desc.",
    });
  }

  // Filter by completion status.
  if (completed !== undefined) {
    if (!["true", "false"].includes(completed)) {
      return res.status(400).json({
        success: false,
        message: "Completed filter must be true or false.",
      });
    }

    const completionStatus = completed === "true";

    tasks = tasks.filter(
      (task) => task.completed === completionStatus
    );
  }

  // Search within task titles and descriptions.
  if (search !== undefined) {
    if (typeof search !== "string" || !search.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search value cannot be empty.",
      });
    }

    const searchTerm = search.trim().toLowerCase();

    tasks = tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm)
    );
  }

  // Sort the filtered tasks.
  tasks.sort((a, b) => {
    const firstValue = a[sortBy];
    const secondValue = b[sortBy];

    let comparison;

    if (typeof firstValue === "string") {
      comparison = firstValue.localeCompare(secondValue);
    } else {
      comparison = firstValue - secondValue;
    }

    return order === "asc" ? comparison : -comparison;
  });

  // Calculate pagination.
  const totalTasks = tasks.length;
  const totalPages = Math.ceil(totalTasks / limitNumber);
  const startIndex = (pageNumber - 1) * limitNumber;

  const paginatedTasks = tasks.slice(
    startIndex,
    startIndex + limitNumber
  );

  return res.status(200).json({
    success: true,
    count: paginatedTasks.length,
    pagination: {
      currentPage: pageNumber,
      limit: limitNumber,
      totalTasks,
      totalPages,
      hasNextPage: pageNumber < totalPages,
      hasPreviousPage: pageNumber > 1 && totalPages > 0,
    },
    data: paginatedTasks,
  });
};

// GET /tasks/:id - Retrieve a task by ID.
const getTaskById = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Task ID must be a valid positive integer.",
    });
  }

  const task = taskStore.getTaskById(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `Task with ID ${id} was not found.`,
    });
  }

  return res.status(200).json({
    success: true,
    data: task,
  });
};

// POST /tasks - Create a new task.
const createTask = (req, res) => {
  const { title, description, completed } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required and must be non-empty strings.",
    });
  }

  if (
    completed !== undefined &&
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({
      success: false,
      message: "Completed must be a boolean value.",
    });
  }

  const newTask = taskStore.createTask({
    title: title.trim(),
    description: description.trim(),
    completed,
  });

  return res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: newTask,
  });
};

// PUT /tasks/:id - Update an existing task.
const updateTask = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Task ID must be a valid positive integer.",
    });
  }

  const existingTask = taskStore.getTaskById(id);

  if (!existingTask) {
    return res.status(404).json({
      success: false,
      message: `Task with ID ${id} was not found.`,
    });
  }

  const { title, description, completed } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required and must be non-empty strings.",
    });
  }

  if (
    completed !== undefined &&
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({
      success: false,
      message: "Completed must be a boolean value.",
    });
  }

  const updatedTask = taskStore.updateTask(id, {
    title: title.trim(),
    description: description.trim(),
    completed,
  });

  return res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: updatedTask,
  });
};

// DELETE /tasks/:id - Delete a task.
const deleteTask = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Task ID must be a valid positive integer.",
    });
  }

  const deletedTask = taskStore.deleteTask(id);

  if (!deletedTask) {
    return res.status(404).json({
      success: false,
      message: `Task with ID ${id} was not found.`,
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
    data: deletedTask,
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
