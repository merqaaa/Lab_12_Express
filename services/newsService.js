const News = require('../models/News');
const AppError = require('../utils/AppError');

exports.getAllNews = async () => {
    return await News.find().populate('createdBy', 'name email');
};

exports.getNewsById = async (id) => {
    const news = await News.findById(id).populate('createdBy', 'name');
    if (!news) {
        throw new AppError('Новину не знайдено', 404);
    }
    return news;
};

exports.createNews = async (data, userId) => {
    return await News.create({
        ...data,
        createdBy: userId
    });
};

exports.updateNews = async (id, data, currentUser) => {
    const news = await News.findById(id);
    if (!news) {
        throw new AppError('Новину не знайдено', 404);
    }

    if (news.createdBy.toString() !== currentUser._id.toString() && currentUser.role !== 'admin') {
        throw new AppError('Ви не маєте прав редагувати цей запис', 403);
    }

    const updatedNews = await News.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });

    return updatedNews;
};

exports.deleteNews = async (id) => {
    const news = await News.findByIdAndDelete(id);
    if (!news) {
        throw new AppError('Новину не знайдено', 404);
    }
    return news;
};
