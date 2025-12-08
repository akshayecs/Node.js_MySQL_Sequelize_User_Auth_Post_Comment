const { User, Post, Comment } = require("../../models");
exports.getViewRaw = async (req, res, next) => {
  try {
    const data = await sequelize.query(
      "SELECT * FROM user_post_comments",
      { type: sequelize.QueryTypes.SELECT }
    );

    res.json({
      success: true,
      count: data.length,
      data
    });
  } catch (err) {
    next(err);
  }
};

exports.getViewORM = async (req, res, next) => {
  try {
    const data = await User.findAll({
      include: [
        {
          model: Post,
          as: "posts",
          include: [
            {
              model: Comment,
              as: "comments"
            }
          ]
        }
      ]
    });

    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};