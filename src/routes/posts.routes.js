const express = require('express');
const router = express.Router();
const postsController = require('../controllers/posts.controller');
const commentsController = require('../controllers/comments.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const validateRequest = require('../middlewares/validations.middleware');
const { createPostValidation, postIdParamValidation } = require('../validations/posts.validations');
const { createCommentValidation } = require('../validations/comments.validations');

// public
router.get('/', postsController.getAll);
router.get('/:id', postIdParamValidation, validateRequest, postsController.getById);

// protected
router.post('/', authMiddleware, createPostValidation, validateRequest, postsController.createPost);
router.delete('/:id', authMiddleware, postIdParamValidation, validateRequest, postsController.deletePost);

// comments under post
router.post('/:id/comments', authMiddleware, createCommentValidation, validateRequest, commentsController.createComment);

module.exports = router;
