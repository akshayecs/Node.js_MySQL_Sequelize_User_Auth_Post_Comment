const { body, param } = require('express-validator');

const createPostValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').trim().notEmpty().withMessage('Content is required')
];

const postIdParamValidation = [
  param('id').isInt({ gt: 0 }).withMessage('Post id must be a positive integer')
];

module.exports = { createPostValidation, postIdParamValidation };
