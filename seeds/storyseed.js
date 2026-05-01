// in seeds folder, create a storySeed.js file
const mongoose = require('mongoose');
const Story = require('../models/story');

mongoose.connect('mongodb://localhost:27017/yelp-camp-maptiler');

const seedStory = async () => {
    await Story.deleteMany({});
    const story = new Story({
        author: 'Test User',
        description: 'This is my amazing camping experience in the mountains!'
    });
    await story.save();
    console.log('Story seeded!');
    mongoose.connection.close();
}

seedStory();