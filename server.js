require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const newsRoutes = require('./routes/newsRoutes');
const AppError = require('./utils/AppError');

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);

app.use((req, res, next) => {
    next(new AppError(`Маршрут ${req.originalUrl} не знайдено`, 404));
});

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.isOperational ? err.message : 'Внутрішня помилка сервера';

    res.status(statusCode).json({
        success: false,
        message
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(process.env.PORT || 3005, () => {
            console.log(`Server is running on port ${process.env.PORT || 3005}`);
        });
    })
    .catch(err => {
        console.error('MongoDB connection error:', err.message);
    });
