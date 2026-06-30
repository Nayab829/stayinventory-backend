import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import HomestayOwner from "../models/user.model.js";

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_REDIRECT_URI,
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                let owner = await HomestayOwner.findOne({ googleId: profile.id });

                if (!owner) {
                    owner = await HomestayOwner.create({
                        googleId: profile.id,
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        profilePicture: profile.photos[0].value,
                    });
                }

                return done(null, owner);
            } catch (error) {
                done(error, null);
            }
        }
    )
);
