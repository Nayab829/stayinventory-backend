import Booking from "../models/booking.model.js";
import Room from "../models/room.model.js";

export const checkRoomAvailability = async (roomId, checkInDate, checkOutDate, excludeBookingId = null) => {
    const room = await Room.findById(roomId);
    if (!room) throw Object.assign(new Error("Room not found"), { status: 404 });

    const query = {
        roomId,
        checkInDate: { $lt: new Date(checkOutDate) },
        checkOutDate: { $gt: new Date(checkInDate) },
    };
    if (excludeBookingId) query._id = { $ne: excludeBookingId };

    const overlappingBookings = await Booking.find(query);

    // Fixed: was missing return inside reduce
    const bookedRooms = overlappingBookings.reduce((sum, b) => sum + b.roomsBooked, 0);
    const availableRooms = room.totalRooms - bookedRooms;

    return { totalRooms: room.totalRooms, bookedRooms, availableRooms };
};
