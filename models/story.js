const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ImageSchema = new Schema({
    url: String,
    filename: String
});

ImageSchema.virtual('thumbnail').get(function () {
    return this.url.replace('/upload', '/upload/w_200');
});



const storySchema=new Schema({
title:String,
author: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    description: String,
    images: [ImageSchema],


});


module.exports = mongoose.model('Story', storySchema);
