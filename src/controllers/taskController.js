const taskService = require('../services/taskService');

function createTask(req, res) {
  const task = taskService.createTask(req.body);

  return res.status(201).json({
    success: true,
    message: 'Görev başarıyla oluşturuldu.',
    data: task,
  });
}

function getTasks(req, res) {
  const result = taskService.listTasks(req.query);

  return res.status(200).json({
    success: true,
    message: 'Görevler listelendi.',
    ...result,
  });
}

function getTaskById(req, res) {
  const task = taskService.getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Görev bulunamadı.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Görev detayı getirildi.',
    data: task,
  });
}

function updateTask(req, res) {
  const task = taskService.updateTask(req.params.id, req.body);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Görev bulunamadı.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Görev başarıyla güncellendi.',
    data: task,
  });
}

function deleteTask(req, res) {
  const deleted = taskService.deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Görev bulunamadı.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Görev başarıyla silindi.',
  });
}

function searchTasks(req, res) {
  const keyword = req.query.keyword;

  if (!keyword || String(keyword).trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Arama için keyword parametresi zorunludur.',
    });
  }

  const data = taskService.searchTasks(keyword);

  return res.status(200).json({
    success: true,
    message: 'Arama sonuçları listelendi.',
    keyword,
    count: data.length,
    data,
  });
}

function getTasksByAssignee(req, res) {
  const data = taskService.getTasksByAssignee(req.params.assignee);

  return res.status(200).json({
    success: true,
    message: 'Kullanıcıya ait görevler listelendi.',
    assignee: String(req.params.assignee).toLowerCase(),
    count: data.length,
    data,
  });
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByAssignee,
};
