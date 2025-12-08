const postsService = require('../services/posts.services');

async function getAll(req, res, next) {
  try {
    const posts = await postsService.getAllPosts();
    res.json({ success: true, data: posts });
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const post = await postsService.getPostById(id);
    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
}

async function createPost(req, res, next) {
  try {
    const { title, content } = req.body;
    const authorId = req.user.id;
    const post = await postsService.createPost({ title, content, authorId });
    res.status(201).json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
}

async function deletePost(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const result = await postsService.deletePost({ id, userId });
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getById, createPost, deletePost };
