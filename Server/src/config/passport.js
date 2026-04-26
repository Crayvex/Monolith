import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/User.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID || process.env.CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET, // Make sure this is in your .env
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // 1. Check if user exists with googleId
        let user = await User.findOne({ googleId: profile.id });
        if (user) {
          return done(null, user);
        }

        // 2. If not, check if user exists with the same email
        const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
        if (!email) {
            return done(new Error("No email found from Google profile"), null);
        }
        
        user = await User.findOne({ email });

        if (user) {
          // Link google account to existing local account
          user.googleId = profile.id;
          await user.save();
          return done(null, user);
        }

        // 3. Create a new user
        // Generate a unique username based on display name
        let baseUsername = profile.displayName ? profile.displayName.replace(/\s+/g, "").toLowerCase() : email.split('@')[0];
        if (baseUsername.length < 3) baseUsername += "user";
        // Trim baseUsername to leave room for counter if needed
        baseUsername = baseUsername.substring(0, 25);
        
        // Ensure uniqueness
        let username = baseUsername;
        let counter = 1;
        while (await User.findOne({ username })) {
          username = `${baseUsername}${counter}`;
          counter++;
        }

        user = await User.create({
          googleId: profile.id,
          username,
          email,
          authProvider: "google",
        });

        done(null, user);
      } catch (err) {
        done(err, null);
      }
    }
  )
);

export default passport;
