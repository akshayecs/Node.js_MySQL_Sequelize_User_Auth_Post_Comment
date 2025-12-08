const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

// catch 404
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Not Found' });
});

// central error handler
app.use(errorHandler);

module.exports = app;
