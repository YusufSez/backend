const { v4: uuidv4 } = require('uuid');
const { readTasks, writeTasks } = require('../utils/fileStore');
const { SORTABLE_FIELDS } = require('../utils/constants');

function getAllTasks() {
  return readTasks();
}

function getTaskById(id) {
  return readTasks().find((task) => task.id === id) || null;
}

function createTask(payload) {
  const tasks = readTasks();
  const now = new Date().toISOString();

  const task = {
    id: uuidv4(),
    title: payload.title.trim(),
    description: payload.description.trim(),
    priority: payload.priority,
    status: payload.status || 'pending',
    assignee: payload.assignee.trim().toLowerCase(),
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(task);
  writeTasks(tasks);
  return task;
}

function updateTask(id, payload) {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  const current = tasks[index];
  const updated = {
    ...current,
    title: payload.title !== undefined ? payload.title.trim() : current.title,
    description:
      payload.description !== undefined
        ? payload.description.trim()
        : current.description,
    priority: payload.priority !== undefined ? payload.priority : current.priority,
    status: payload.status !== undefined ? payload.status : current.status,
    assignee:
      payload.assignee !== undefined
        ? payload.assignee.trim().toLowerCase()
        : current.assignee,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updated;
  writeTasks(tasks);
  return updated;
}

function deleteTask(id) {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  writeTasks(tasks);
  return true;
}

function searchTasks(keyword) {
  const normalized = String(keyword || '').trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  return readTasks().filter((task) => {
    return (
      task.title.toLowerCase().includes(normalized) ||
      task.description.toLowerCase().includes(normalized) ||
      task.assignee.toLowerCase().includes(normalized)
    );
  });
}

function getTasksByAssignee(assignee) {
  const normalized = String(assignee || '').trim().toLowerCase();
  return readTasks().filter((task) => task.assignee === normalized);
}

function listTasks(query = {}) {
  let tasks = [...readTasks()];

  if (query.status) {
    tasks = tasks.filter((task) => task.status === query.status);
  }

  if (query.priority) {
    tasks = tasks.filter((task) => task.priority === query.priority);
  }

  if (query.assignee) {
    const assignee = String(query.assignee).trim().toLowerCase();
    tasks = tasks.filter((task) => task.assignee === assignee);
  }

  if (query.keyword) {
    const keyword = String(query.keyword).trim().toLowerCase();
    tasks = tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(keyword) ||
        task.description.toLowerCase().includes(keyword)
    );
  }

  const sortField = SORTABLE_FIELDS.includes(query.sort) ? query.sort : 'createdAt';
  const sortOrder = query.order === 'asc' ? 1 : -1;

  tasks.sort((a, b) => {
    const left = a[sortField];
    const right = b[sortField];

    if (left < right) return -1 * sortOrder;
    if (left > right) return 1 * sortOrder;
    return 0;
  });

  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const total = tasks.length;
  const totalPages = Math.max(Math.ceil(total / limit), 1);
  const start = (page - 1) * limit;
  const data = tasks.slice(start, start + limit);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByAssignee,
  listTasks,
};
