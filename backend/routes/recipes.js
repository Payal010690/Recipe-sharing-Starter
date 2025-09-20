const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const auth = require('../middleware/auth');
const upload = require('../config/multer');

// GET /api/recipes - paginated (query: page, limit)
router.get('/', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  try {
    const recipes = await Recipe.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip((page-1)*limit)
      .limit(limit);
    const total = await Recipe.countDocuments();
    res.json({ data: recipes, page, totalPages: Math.ceil(total/limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET single recipe
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('author', 'name email');
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create recipe
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { title, description, ingredients, steps } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
    const recipe = new Recipe({
      title,
      description,
      ingredients: ingredients ? JSON.parse(ingredients) : [],
      steps: steps ? JSON.parse(steps) : [],
      imageUrl,
      author: req.user._id
    });
    await recipe.save();
    res.status(201).json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update recipe (only owner)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });
    const { title, description, ingredients, steps } = req.body;
    if (title) recipe.title = title;
    if (description) recipe.description = description;
    if (ingredients) recipe.ingredients = JSON.parse(ingredients);
    if (steps) recipe.steps = JSON.parse(steps);
    if (req.file) recipe.imageUrl = `/uploads/${req.file.filename}`;
    await recipe.save();
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete recipe (only owner)
router.delete('/:id', auth, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    if (recipe.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });
    await recipe.remove();
    res.json({ message: 'Recipe removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Like/unlike
router.post('/:id/like', auth, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    const idx = recipe.likes.indexOf(req.user._id);
    if (idx === -1) recipe.likes.push(req.user._id);
    else recipe.likes.splice(idx, 1);
    await recipe.save();
    res.json({ likesCount: recipe.likes.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    const comment = { author: req.user._id, text: req.body.text };
    recipe.comments.push(comment);
    await recipe.save();
    res.status(201).json(recipe.comments[recipe.comments.length - 1]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Edit / Delete comment (only comment author)
router.put('/:id/comments/:commentId', auth, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    const comment = recipe.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });
    comment.text = req.body.text || comment.text;
    await recipe.save();
    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id/comments/:commentId', auth, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    const comment = recipe.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });
    comment.remove();
    await recipe.save();
    res.json({ message: 'Comment removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
