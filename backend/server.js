const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, '..', 'frontend', 'src', 'images')));

const models = require('./models/models.js');

app.get('/test/info', (req, res) => {
  try {
    const schemaInfo = models.schemaModel();
    res.json(schemaInfo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/user/list', (req, res) => {
  try {
    const users = models.userListModel();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/user/:id', (req, res) => {
  try {
    const user = models.userModel(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/photosOfUser/:id', (req, res) => {
  try {
    const photos = models.photoOfUserModel(req.params.id);
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is running',
    timestamp: new Date().toISOString()
  });
});

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

app.listen(PORT, () => {
  console.log(`Photo Sharing App server is running on http://localhost:${PORT}`);
  console.log(`GET  http://localhost:${PORT}/test/info`);
  console.log(`GET  http://localhost:${PORT}/user/list`);
  console.log(`GET  http://localhost:${PORT}/user/:id`);
  console.log(`GET  http://localhost:${PORT}/photosOfUser/:id`);
});

module.exports = app;
