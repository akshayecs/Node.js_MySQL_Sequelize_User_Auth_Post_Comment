const db = require('../../models/index');

async function getAllPosts() {
  const posts = await db.Post.findAll({
    include: [
      { model: db.User, as: 'author', attributes: ['id', 'name', 'email'] },
      { model: db.Comment, as: 'comments', include: [{ model: db.User, as: 'author', attributes: ['id','name'] }] }
    ],
    order: [['createdAt', 'DESC']]
  });
  return posts;
}

async function getPostById(id) {
  const post = await db.Post.findByPk(id, {
    include: [
      { model: db.User, as: 'author', attributes: ['id', 'name', 'email'] },
      { model: db.Comment, as: 'comments', include: [{ model: db.User, as: 'author', attributes: ['id','name'] }] }
    ]
  });
  if (!post) {
    const err = new Error('Post not found');
    err.status = 404;
    throw err;
  }
  return post;
}

async function createPost({ title, content, authorId }) {
  const post = await db.Post.create({ title, content, authorId });
  return post;
}

async function deletePost({ id, userId }) {
  const post = await db.Post.findByPk(id);
  if (!post) {
    const err = new Error('Post not found');
    err.status = 404;
    throw err;
  }
  if (post.authorId !== userId) {
    const err = new Error('Not authorized to delete this post');
    err.status = 403;
    throw err;
  }
  await post.destroy(); // permanent delete; switch to soft by using paranoid if needed
  return { message: 'Post deleted' };
}

module.exports = { getAllPosts, getPostById, createPost, deletePost };
