import express from "express";
import {
    createBooking,
    getPropertyBookings,
    markPaid,
    getRevenue,
} from "../controllers/booking.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Order matters: /revenue before /:id
router.post("/", protect, createBooking);
router.get("/property/:propertyId/revenue", protect, getRevenue);
router.get("/property/:propertyId", protect, getPropertyBookings);
router.patch("/:id", protect, markPaid);

export default router;
