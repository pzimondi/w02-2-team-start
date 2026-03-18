// models/temples.js
module.exports = (mongoose) => {
  const Temple = mongoose.model(
    'temples',
    mongoose.Schema(
      {
        temple_id: {
          type: Number,
          required: [true, 'temple_id is required'],
          unique: true,
        },
        name: {
          type: String,
          required: [true, 'Name is required'],
          trim: true,
          minlength: [2, 'Name must be at least 2 characters long'],
        },
        location: {
          type: String,
          required: [true, 'Location is required'],
          trim: true,
        },
        dedicated: {
          type: String,
          trim: true,
        },
        additionalInfo: {
          type: Boolean,
          default: false,
        },
      },
      { timestamps: true }
    )
  );

  return Temple;
};