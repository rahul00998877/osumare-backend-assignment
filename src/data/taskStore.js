
let tasks = [];
let nextTaskId = 1;

const getAllTasks = () => {
  return tasks;
};

const getTaskById = (id) => {
  return tasks.find((task) => task.id === id);
};

const createTask = ({ title, description, completed = false }) => {
  const now = new Date().toISOString();

  const newTask = {
    id: nextTaskId++,
    title,
    description,
    completed,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  return newTask;
};

const updateTask = (id, { title, description, completed }) => {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  task.title = title;
  task.description = description;
  task.completed = completed ?? task.completed;
  task.updatedAt = new Date().toISOString();

  return task;
};

const deleteTask = (id) => {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  return tasks.splice(taskIndex, 1)[0];
};

// Clear all tasks and reset the ID counter.
const resetTasks = () => {
  tasks = [];
  nextTaskId = 1;
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  resetTasks,
};
