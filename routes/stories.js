const express = require('express');
const router = express.Router();
const stories = require('../controllers/stories');
const catchAsync = require('../utils/catchAsync');
const { isLoggedIn, isAuthor, validateCampground } = require('../middleware');
const multer = require('multer');
const { storage } = require('../cloudinary');
const upload = multer({ storage });

const Campground = require('../models/campground');

router.route('/')
    .get(catchAsync(stories.index))
    .post(isLoggedIn, upload.array('image'), catchAsync(stories.createStory))

router.get('/new', isLoggedIn, stories.new)
router.get('/:id', catchAsync(stories.showStory))








module.exports = router;
