import Booking from "../models/booking.model.js";
import Room from "../models/room.model.js";
import mongoose from "mongoose";
import { calcCheckout } from "../utils/calcCheckout.js";
import { checkRoomAvailability } from "../utils/checkRoomAvailability.js";
import { checkPropertyOwnership } from "../utils/checkOwnership.js";

export const createBooking = async (req, res) => {
    const { propertyId, roomId, guestName, guestPhone, checkInDate, noOfNights, roomsBooked, pricePerNight, advancePaid = 0, notes } = req.body;

    if (!propertyId || !roomId || !guestName || !guestPhone || !checkInDate || !noOfNights || !roomsBooked || !pricePerNight) {
        return res.status(400).json({ success: false, message: "All required fields are mandatory." });
    }

    try {
        const room = await Room.findById(roomId);
        if (!room) return res.status(404).json({ success: false, message: "Room not found." });

        const checkIn = new Date(checkInDate);
        const checkOut = calcCheckout(checkIn, Number(noOfNights));

        const { availableRooms } = await checkRoomAvailability(roomId, checkIn, checkOut);
        if (roomsBooked > availableRooms) {
            return res.status(409).json({ success: false, message: `Only ${availableRooms} room(s) available for ${room.roomName}.` });
        }

        const totalAmount = roomsBooked * pricePerNight * noOfNights;

        const booking = await Booking.create({
            propertyId, roomId, guestName, guestPhone,
            checkInDate: checkIn, checkOutDate: checkOut,
            noOfNights, roomsBooked, totalAmount, advancePaid, notes,
        });

        return res.status(201).json({ success: true, booking });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const getPropertyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ propertyId: req.params.propertyId })
            .populate("roomId", "roomName")
            .sort({ checkInDate: 1 });
        return res.json(bookings);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const markPaid = async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { advancePaid: req.body.advancePaid, notes: req.body.notes },
            { new: true }
        );
        if (!booking) return res.status(404).json({ error: "Booking not found" });
        return res.json(booking);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getRevenue = async (req, res) => {
    try {
        const today = new Date();
        const propertyObjId = new mongoose.Types.ObjectId(req.params.propertyId);
        const result = await Booking.aggregate([
            { $match: { propertyId: propertyObjId } },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" },
                    totalCollected: { $sum: "$advancePaid" },
                    totalBookings: { $sum: 1 },
                    upcomingBookings: {
                        $sum: { $cond: [{ $gte: ["$checkOutDate", today] }, 1, 0] }
                    },
                },
            },
        ]);

        const data = result[0] ?? { totalRevenue: 0, totalCollected: 0, totalBookings: 0, upcomingBookings: 0 };
        data.totalOutstanding = data.totalRevenue - data.totalCollected;
        delete data._id;

        return res.json(data);
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};
