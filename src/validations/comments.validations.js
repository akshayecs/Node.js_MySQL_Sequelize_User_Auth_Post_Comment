const { body, param } = require('express-validator');

const createCommentValidation = [
  param('id').isInt({ gt: 0 }).withMessage('Post id must be a positive integer'),
  body('text').trim().notEmpty().withMessage('Comment text is required')
];

module.exports = { createCommentValidation };
