import jwt from "jsonwebtoken";

export const googleSuccess = (req, res) => {
    try {
        const owner = req.user;

        const token = jwt.sign(
            { _id: owner._id, name: owner.name, email: owner.email },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // Set httpOnly cookie — browser sends it automatically on every request
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,        // set to true in production (HTTPS)
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,  // 7 days
        });

        res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
    } catch (error) {
        console.error("Auth error:", error);
        res.status(500).json({ success: false, message: "Authentication failed" });
    }
};

export const logout = (req, res) => {
    res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
    res.json({ success: true, message: "Logged out successfully" });
};
