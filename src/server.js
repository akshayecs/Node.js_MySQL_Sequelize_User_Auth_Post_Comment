require('dotenv').config();
const app = require('./app');
const db = require('../models/index');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    // sync database - for production use migrations
    await db.sequelize.authenticate();
    console.log('DB connected');
    await db.sequelize.sync({ alter: true }); // alter:true for development; use migrations for production
    console.log('DB synced');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();
