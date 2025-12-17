const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const apiTestModel = new Schema(
  {
    username: {
      type: String,
      required: true,
      
    },

    email: {
      type: String,
      required: true,
      
    },

    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    tags: {
      type: [String], 
    },

    description: {
      type: String, 
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required:true, 
      },
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive",
    },
  },
  { timestamps: true }
);

//  Single-field index 
apiTestModel.index({ username: 1 });

//  Compound index
apiTestModel.index({ firstName: 1, lastName: 1 });

//  Multikey index 
apiTestModel.index({ tags: 1 });

// Text index
apiTestModel.index({ description: "text" });

// Geospatial index
apiTestModel.index({ location: "2dsphere" });

// Partial index 
apiTestModel.index(
  { status: 1 },
  { partialFilterExpression: { status: "active" } }
);
// Unique index (email)
apiTestModel.index({ email: 1 }, { unique: true });

const apiModel = mongoose.model("user", apiTestModel);
module.exports = apiModel;
