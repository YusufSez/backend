const reportService = require('../services/reportService');

function getCompleted(req, res) {
  const data = reportService.getCompletedCount();

  return res.status(200).json({
    success: true,
    message: 'Tamamlanan görev sayısı getirildi.',
    data,
  });
}

function getPending(req, res) {
  const data = reportService.getPendingCount();

  return res.status(200).json({
    success: true,
    message: 'Bekleyen görev sayısı getirildi.',
    data,
  });
}

function getSummary(req, res) {
  const data = reportService.getSummary();

  return res.status(200).json({
    success: true,
    message: 'Genel sistem özeti getirildi.',
    data,
  });
}

module.exports = {
  getCompleted,
  getPending,
  getSummary,
};
