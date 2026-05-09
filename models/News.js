const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    headline: {
        type: String,
        required: [true, 'Headline is required'],
        trim: true,
        maxlength: [200, 'Headline cannot exceed 200 characters']
    },
    body: {
        type: String,
        required: [true, 'Body is required'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: {
            values: ['politics', 'sports', 'technology', 'entertainment', 'science', 'health', 'business', 'world'],
            message: 'Category must be one of: politics, sports, technology, entertainment, science, health, business, world'
        },
        lowercase: true,
        trim: true
    },
    source: {
        type: String,
        required: [true, 'Source is required'],
        trim: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'News must belong to a user']
    },
    publishedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('News', newsSchema);
