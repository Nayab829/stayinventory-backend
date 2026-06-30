import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HomestayOwner",
      required: true,
    },

    propertyName: {
      type: String,
      required: true,
    },

    contactNumber: {
      type: String,
      required: true,
    },

    whatsappNumber: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    region: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    }

  },
  {
    timestamps: true,
  }
);

propertySchema.index({ slug: 1 }, { unique: true });

const Property = mongoose.model("Property", propertySchema);
export default Property;