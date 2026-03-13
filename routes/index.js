const routes = require('express').Router();
const temple = require('./temple');

// Mounts the Swagger UI at /api-docs
routes.use('/', require('./swagger'));

// All temple CRUD routes
routes.use('/temples', temple);

// Root route — returns link to external docs
routes.use(
  '/',
  (docData = (req, res) => {
    let docData = {
      documentationURL: 'https://nathanbirch.github.io/nathan-byui-api-docs',
    };
    res.send(docData);
  })
);

module.exports = routes;