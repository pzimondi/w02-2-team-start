// controllers/temple.js
const db = require('../models');
const mongoose = require('mongoose');
const Temple = db.temples;

const apiKey =
  'Ezl0961tEpx2UxTZ5v2uKFK91qdNAr5npRlMT1zLcE3Mg68Xwaj3N8Dyp1R8IvFenrVwHRllOUxF0Og00l0m9NcaYMtH6Bpgdv7N';

// ─── Helper: centralized error handler ───────────────────────────────────────
const handleError = (res, err) => {
  if (err.name === 'ValidationError') {
    // Mongoose schema validation failed (required, minlength, etc.)
    return res.status(400).send({ message: err.message });
  }
  if (err.name === 'CastError') {
    // Invalid MongoDB ObjectId format
    return res.status(400).send({ message: 'Invalid ID format.' });
  }
  if (err.code === 11000) {
    // Duplicate unique field (temple_id already exists)
    return res.status(409).send({ message: 'A temple with that temple_id already exists.' });
  }
  return res.status(500).send({ message: err.message || 'An unexpected server error occurred.' });
};

// ─── POST /temples ────────────────────────────────────────────────────────────
exports.create = (req, res) => {
  // #swagger.tags = ['Temples']
  // #swagger.description = 'Create a new temple record'
  if (!req.body.name) {
    return res.status(400).send({ message: 'Content can not be empty!' });
  }

  const temple = new Temple({
    temple_id: req.body.temple_id,
    name: req.body.name,
    location: req.body.location,
    dedicated: req.body.dedicated,
    additionalInfo: req.body.additionalInfo,
  });

  temple
    .save()
    .then((data) => {
      res.status(201).json(data);
    })
    .catch((err) => handleError(res, err));
};

// ─── GET /temples ─────────────────────────────────────────────────────────────
exports.findAll = (req, res) => {
  // #swagger.tags = ['Temples']
  // #swagger.description = 'Retrieve all temples. Requires apiKey header.'
  if (req.header('apiKey') !== apiKey) {
    return res.status(401).send({ message: 'Invalid apiKey, please read the documentation.' });
  }

  Temple.find(
    {},
    { temple_id: 1, name: 1, location: 1, dedicated: 1, additionalInfo: 1, _id: 0 }
  )
    .then((data) => {
      if (!data || data.length === 0) {
        return res.status(404).send({ message: 'No temples found.' });
      }
      res.status(200).json(data);
    })
    .catch((err) => handleError(res, err));
};

// ─── GET /temples/:temple_id ──────────────────────────────────────────────────
exports.findOne = (req, res) => {
  // #swagger.tags = ['Temples']
  // #swagger.description = 'Retrieve a single temple by temple_id. Requires apiKey header.'
  if (req.header('apiKey') !== apiKey) {
    return res.status(401).send({ message: 'Invalid apiKey, please read the documentation.' });
  }

  const temple_id = req.params.temple_id;

  if (isNaN(temple_id)) {
    return res.status(400).send({ message: 'temple_id must be a number.' });
  }

  Temple.find({ temple_id: Number(temple_id) })
    .then((data) => {
      if (!data || data.length === 0) {
        return res.status(404).send({ message: 'Not found Temple with id ' + temple_id });
      }
      res.status(200).json(data[0]);
    })
    .catch((err) => handleError(res, err));
};

// ─── PUT /temples/:id ─────────────────────────────────────────────────────────
exports.update = (req, res) => {
  // #swagger.tags = ['Temples']
  // #swagger.description = 'Update a temple by its MongoDB _id'
  if (!req.body) {
    return res.status(400).send({ message: 'Data to update can not be empty!' });
  }

  const id = req.params.id;

  // Validate that the id is a valid MongoDB ObjectId before querying
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({ message: 'Invalid MongoDB id format.' });
  }

  Temple.findByIdAndUpdate(
    id,
    req.body,
    {
      useFindAndModify: false,
      runValidators: true, // Enforce schema validation on update
      new: true,           // Return the updated document
    }
  )
    .then((data) => {
      if (!data) {
        return res.status(404).send({
          message: `Cannot update Temple with id=${id}. Temple was not found.`,
        });
      }
      res.status(204).send();
    })
    .catch((err) => handleError(res, err));
};

// ─── DELETE /temples/:id ──────────────────────────────────────────────────────
exports.delete = (req, res) => {
  // #swagger.tags = ['Temples']
  // #swagger.description = 'Delete a temple by its MongoDB _id'
  const id = req.params.id;

  // Validate that the id is a valid MongoDB ObjectId before querying
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({ message: 'Invalid MongoDB id format.' });
  }

  Temple.findByIdAndRemove(id)
    .then((data) => {
      if (!data) {
        return res.status(404).send({
          message: `Cannot delete Temple with id=${id}. Temple was not found.`,
        });
      }
      res.status(204).send();
    })
    .catch((err) => handleError(res, err));
};