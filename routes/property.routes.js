import express from "express";
import {
    createProperty,
    getPropertyById,
    getOwnerProperties,
    getPropertyBySlug,
} from "../controllers/property.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Order matters: specific paths must come before /:id
router.post("/", protect, createProperty);
router.get("/slug/:slug", getPropertyBySlug);
router.get("/owner/:ownerId", protect, getOwnerProperties);
router.get("/:id", (req, res, next) => {
    // Safety check: reject non-ObjectId looking ids to avoid cast errors
    if (req.params.id === "owner" || req.params.id === "slug") {
        return res.status(404).json({ error: "Not found" });
    }
    return getPropertyById(req, res, next);
});

export default router;
