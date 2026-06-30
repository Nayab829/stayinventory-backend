import Room from "../models/room.model.js";
import { checkPropertyOwnership } from "../utils/checkOwnership.js";

export const createRoom = async (req, res) => {
    const { propertyId, roomName, totalRooms, roomOnlyPrice, breakfastPrice, breakfastDinnerPrice, allMealsPrice } = req.body;

    if (!propertyId || !roomName || totalRooms == null) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    if ([roomOnlyPrice, breakfastPrice, breakfastDinnerPrice, allMealsPrice].some(p => p < 0)) {
        return res.status(400).json({ error: "Price fields must be non-negative" });
    }

    try {
        const count = await Room.countDocuments({ propertyId });
        if (count >= 5) {
            return res.status(403).json({ error: "Free plan limit of 5 room types reached" });
        }
        const room = await Room.create({ propertyId, roomName, totalRooms, roomOnlyPrice, breakfastPrice, breakfastDinnerPrice, allMealsPrice });
        return res.status(201).json(room);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getPropertyRooms = async (req, res) => {
    try {
        const rooms = await Room.find({ propertyId: req.params.propertyId });
        return res.json(rooms);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.roomId);
        if (!room) return res.status(404).json({ success: false, message: "Room not found" });
        return res.json({ success: true, room });
    } catch {
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const updateRoom = async (req, res) => {
    try {
        const room = await Room.findById(req.params.roomId);
        if (!room) return res.status(404).json({ success: false, message: "Room not found" });

        await checkPropertyOwnership(room.propertyId, req.user._id);

        const updated = await Room.findByIdAndUpdate(req.params.roomId, req.body, { new: true });
        return res.json({ success: true, room: updated });
    } catch (error) {
        return res.status(error.status || 500).json({ success: false, message: error.message || "Internal Server Error" });
    }
};

export const deleteRoom = async (req, res) => {
    try {
        const room = await Room.findById(req.params.roomId);
        if (!room) return res.status(404).json({ success: false, message: "Room not found" });

        await checkPropertyOwnership(room.propertyId, req.user._id);
        await Room.findByIdAndDelete(req.params.roomId);
        return res.json({ success: true, message: "Room deleted successfully" });
    } catch (error) {
        return res.status(error.status || 500).json({ success: false, message: error.message || "Internal Server Error" });
    }
};
