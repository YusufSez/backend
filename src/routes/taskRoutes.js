const express = require('express');
const taskController = require('../controllers/taskController');
const {
  validateCreateTask,
  validateUpdateTask,
} = require('../middleware/validateTask');

const router = express.Router();

// Gelişmiş özellikler — spesifik rotalar parametreli rotadan önce tanımlanır
router.get('/search', taskController.searchTasks);
router.get('/assignee/:assignee', taskController.getTasksByAssignee);

// CRUD
router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', validateCreateTask, taskController.createTask);
router.put('/:id', validateUpdateTask, taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
