import mongoose from "mongoose"
const homestayOwnerSchema = new mongoose.Schema({
    googleId: {
        type: String,
        unique: true,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    profilePicture: {
        type: String,
    },
}, {
    timestamps: true
})

const HomestayOwner = mongoose.model(
    "HomestayOwner",
    homestayOwnerSchema
);

export default HomestayOwner;