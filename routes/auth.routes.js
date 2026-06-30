import express from "express";
import passport from "passport";
import {
    googleSuccess,
    logout,
} from "../controllers/auth.controller.js";
import HomestayOwner from "../models/user.model.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get(
    "/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
        session: false,
    })
);

router.get(
    "/google/callback",
    passport.authenticate("google", {
        failureRedirect: "/login",
        session: false,
    }),
    googleSuccess
);
router.get("/me", protect, async (req, res) => {
    try {
        const owner = await HomestayOwner.findById(req.user._id).select("-__v");
        if (!owner) return res.status(404).json({ success: false, message: "User not found" });
        res.status(200).json({ success: true, owner });
    } catch (error) {
        res.status(500).json({ success: false, message: "Something went wrong" });
    }
});
router.post("/logout", logout);

export default router;