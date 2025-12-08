const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const postsRoutes = require('./posts.routes');
const viewRoutes = require('./view.routes');

router.use('/auth', authRoutes);
router.use('/posts', postsRoutes);
router.use("/view", viewRoutes);

module.exports = router;
