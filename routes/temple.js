const routes = require('express').Router();
const temples = require('../controllers/temple.js');
const validation = require('../middleware/validate');

routes.get('/', temples.findAll);
routes.get('/:temple_id', temples.findOne);
routes.post('/', validation.saveTemple, temples.create);
routes.put('/:id', validation.saveTemple, temples.update);
routes.delete('/:id', temples.delete);

module.exports = routes;