const commentsService = require('../services/comments.services');

async function createComment(req, res, next) {
  try {
    const { id } = req.params; // postId from route
    const { text } = req.body;
    const authorId = req.user.id;
    const comment = await commentsService.createComment({ postId: id, authorId, text });
    res.status(201).json({ success: true, data: comment });
  } catch (err) {
    next(err);
  }
}

module.exports = { createComment };
