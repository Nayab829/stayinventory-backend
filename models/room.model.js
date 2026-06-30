import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        propertyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Property",
            required: true,
        },

        roomName: {
            type: String,
            required: true,
            trim: true,
        },

        totalRooms: {
            type: Number,
            required: true,
            min: 1,
        },

        roomOnlyPrice: {
            type: Number,
            required: true,
            min: 0,
        },

        breakfastPrice: {
            type: Number,
            required: true,
            min: 0,
        },

        breakfastDinnerPrice: {
            type: Number,
            required: true,
            min: 0,
        },

        allMealsPrice: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;