const { PRIORITIES, STATUSES } = require('../utils/constants');

/**
 * Validation Middleware
 * title, description, priority, assignee alanlarını doğrular.
 */
function validateCreateTask(req, res, next) {
  const errors = validatePayload(req.body, { requireAll: true });

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz veya eksik veri gönderildi.',
      errors,
    });
  }

  next();
}

function validateUpdateTask(req, res, next) {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz veya eksik veri gönderildi.',
      errors: ['Güncelleme için en az bir alan gönderilmelidir.'],
    });
  }

  const errors = validatePayload(req.body, { requireAll: false });

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz veya eksik veri gönderildi.',
      errors,
    });
  }

  next();
}

function validatePayload(body, { requireAll }) {
  const errors = [];
  const { title, description, priority, assignee, status } = body;

  if (requireAll || title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      errors.push('title zorunludur ve boş olamaz.');
    } else if (title.trim().length < 3) {
      errors.push('title en az 3 karakter olmalıdır.');
    } else if (title.trim().length > 120) {
      errors.push('title en fazla 120 karakter olabilir.');
    }
  }

  if (requireAll || description !== undefined) {
    if (typeof description !== 'string' || description.trim().length === 0) {
      errors.push('description zorunludur ve boş olamaz.');
    } else if (description.trim().length > 1000) {
      errors.push('description en fazla 1000 karakter olabilir.');
    }
  }

  if (requireAll || priority !== undefined) {
    if (typeof priority !== 'string' || !PRIORITIES.includes(priority)) {
      errors.push(`priority şu değerlerden biri olmalıdır: ${PRIORITIES.join(', ')}`);
    }
  }

  if (requireAll || assignee !== undefined) {
    if (typeof assignee !== 'string' || assignee.trim().length === 0) {
      errors.push('assignee zorunludur ve boş olamaz.');
    } else if (assignee.trim().length > 60) {
      errors.push('assignee en fazla 60 karakter olabilir.');
    }
  }

  if (status !== undefined) {
    if (typeof status !== 'string' || !STATUSES.includes(status)) {
      errors.push(`status şu değerlerden biri olmalıdır: ${STATUSES.join(', ')}`);
    }
  }

  return errors;
}

module.exports = {
  validateCreateTask,
  validateUpdateTask,
};
