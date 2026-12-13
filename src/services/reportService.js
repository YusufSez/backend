const { getAllTasks } = require('./taskService');

function getCompletedCount() {
  const tasks = getAllTasks();
  const completed = tasks.filter((task) => task.status === 'completed');

  return {
    status: 'completed',
    count: completed.length,
    tasks: completed,
  };
}

function getPendingCount() {
  const tasks = getAllTasks();
  const pending = tasks.filter((task) => task.status === 'pending');

  return {
    status: 'pending',
    count: pending.length,
    tasks: pending,
  };
}

function getSummary() {
  const tasks = getAllTasks();

  const byStatus = {
    pending: 0,
    'in-progress': 0,
    completed: 0,
  };

  const byPriority = {
    low: 0,
    medium: 0,
    high: 0,
  };

  const byAssignee = {};

  for (const task of tasks) {
    if (byStatus[task.status] !== undefined) {
      byStatus[task.status] += 1;
    }

    if (byPriority[task.priority] !== undefined) {
      byPriority[task.priority] += 1;
    }

    byAssignee[task.assignee] = (byAssignee[task.assignee] || 0) + 1;
  }

  return {
    totalTasks: tasks.length,
    byStatus,
    byPriority,
    byAssignee,
    completionRate:
      tasks.length === 0
        ? 0
        : Number(((byStatus.completed / tasks.length) * 100).toFixed(2)),
  };
}

module.exports = {
  getCompletedCount,
  getPendingCount,
  getSummary,
};
