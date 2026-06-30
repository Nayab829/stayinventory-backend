import Property from "../models/property.model.js";
import Room from "../models/room.model.js";
import { checkRoomAvailability } from "../utils/checkRoomAvailability.js";

export const getAvailability = async (req, res) => {
    try {
        const { propertyId, checkIn, nights = 1 } = req.query;

        if (!propertyId || !checkIn) {
            return res.status(400).json({ error: "propertyId and checkIn are required" });
        }

        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkInDate.getTime() + Number(nights) * 86_400_000);

        const rooms = await Room.find({ propertyId });

        const result = await Promise.all(
            rooms.map(async (room) => {
                const { availableRooms } = await checkRoomAvailability(room._id, checkInDate, checkOutDate);
                return { room, availableCount: availableRooms };
            })
        );

        return res.json(result);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};
