const validator = require('../helpers/validate');

const saveTemple = (req, res, next) => {
  const validationRule = {
    temple_id: 'required|integer',
    name: 'required|string',
    location: 'required|string',
    dedicated: 'string',
    additionalInfo: 'boolean',
  };

  validator(req.body, validationRule, {}, (err, status) => {
    if (!status) {
      res.status(412).send({
        success: false,
        message: 'Validation failed',
        data: err,
      });
    } else {
      next();
    }
  });
};

module.exports = { saveTemple };