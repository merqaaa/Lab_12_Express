const catchAsync = require('../utils/catchAsync');
const newsService = require('../services/newsService');

exports.getAllNews = catchAsync(async (req, res) => {
    const news = await newsService.getAllNews();

    res.status(200).json({
        success: true,
        count: news.length,
        data: news
    });
});

exports.getNews = catchAsync(async (req, res) => {
    const news = await newsService.getNewsById(req.params.id);

    res.status(200).json({
        success: true,
        data: news
    });
});

exports.createNews = catchAsync(async (req, res) => {
    const news = await newsService.createNews(req.body, req.user._id);

    res.status(201).json({
        success: true,
        data: news
    });
});

exports.updateNews = catchAsync(async (req, res) => {
    const news = await newsService.updateNews(req.params.id, req.body, req.user);

    res.status(200).json({
        success: true,
        data: news
    });
});

exports.deleteNews = catchAsync(async (req, res) => {
    await newsService.deleteNews(req.params.id);

    res.status(200).json({
        success: true,
        message: 'Новину видалено'
    });
});
