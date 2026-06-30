import express from "express";
import {
    createRoom,
    getPropertyRooms,
    getRoomById,
    updateRoom,
    deleteRoom,
} from "../controllers/room.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createRoom);
router.get("/property/:propertyId", getPropertyRooms);   // public — guests need this
router.get("/:roomId", getRoomById);
router.put("/:roomId", protect, updateRoom);
router.delete("/:roomId", protect, deleteRoom);

export default router;
