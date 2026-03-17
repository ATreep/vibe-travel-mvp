require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const experiencesRoutes = require('./routes/experiences');
const categoriesRoutes = require('./routes/categories');
const favoritesRoutes = require('./routes/favorites');
const commentsRoutes = require('./routes/comments');
const adminRoutes = require('./routes/admin');

app.get('/', (req, res) => {
  res.json({ message: 'Travel API Server is running!' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/experiences', experiencesRoutes);
app.use('/api/v1/experiences/:experienceId/comments', commentsRoutes);
app.use('/api/v1/categories', categoriesRoutes);
app.use('/api/v1/favorites', favoritesRoutes);
app.use('/api/v1/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).json({ code: 404, message: 'Route not found', data: null });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ code: 500, message: '服务器内部错误', data: null });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
