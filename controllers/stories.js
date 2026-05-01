const Story = require('../models/story');
const { cloudinary } = require("../cloudinary");

module.exports.index = async (req, res) => {
    const stories = await Story.find({}).populate('author');  // ← add populate
    res.render('stories/index', { stories });
}


module.exports.new=async (req,res) =>{
res.render('stories/new');
}

module.exports.createStory = async (req, res, next) => {
    const story = new Story(req.body.story);
    story.images = req.files.map(f => ({ url: f.path, filename: f.filename }));
    story.author = req.user._id;
await story.save();


req.flash('success', 'Successfully added your story');
    res.redirect(`/stories/${story._id}`)
}

module.exports.showStory = async (req, res) => {
    const story = await Story.findById(req.params.id).populate('author');  // ← add populate
    res.render('stories/show', { story });
}