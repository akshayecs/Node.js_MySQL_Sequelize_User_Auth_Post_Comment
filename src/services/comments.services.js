const db = require('../../models/index');
async function createComment({ postId, authorId, text }) {
  const post = await db.Post.findByPk(postId);
  if (!post) {
    const err = new Error('Post not found');
    err.status = 404;
    throw err;
  }
  const comment = await db.Comment.create({ text, postId, authorId });
  return comment;
}

module.exports = { createComment };
