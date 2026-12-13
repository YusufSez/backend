const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz JSON gövdesi gönderildi.',
    });
  }
  return next(err);
});

app.use(logger);

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TASKFLOW API çalışıyor.',
    version: '1.0.0',
    endpoints: {
      tasks: '/tasks',
      reports: '/reports',
      health: '/health',
    },
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.use('/tasks', taskRoutes);
app.use('/reports', reportRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint bulunamadı: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({
    success: false,
    message: 'Sunucu hatası oluştu.',
  });
});

app.listen(PORT, () => {
  console.log(`TASKFLOW API http://localhost:${PORT} adresinde çalışıyor.`);
});

module.exports = app;
