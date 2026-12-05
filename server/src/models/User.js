import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            select: false,
            default: null
        },

        googleId: {
            type: String,
            unique: true,
            sparse: true
        },

        profileImage: {
            type: String,
            default: ""
        },

        authProvider: {
            type: String,
            enum: ["local", "google", "both"],
            default: "local"
        },

        country: {
            type: String,
            default: ""
        },

        city: {
            type: String,
            default: ""
        },

        age: {
            type: Number,
            min: 13,
            max: 120,
            default: null
        },

        emailVerified: {
            type: Boolean,
            default: false
        },
        emailVerifiedAt: {
            type: Date,
            default: null
        },
        profileCompleted: {
            type: Boolean,
            default: false
        },
        verificationEmailSentAt: {
            type: Date,
            default: null
        },
    },
    {
        timestamps: true
    }
);

export default mongoose.model("User", userSchema);