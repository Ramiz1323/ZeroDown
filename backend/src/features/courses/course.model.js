import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    level: {
        type: String,
        required: true,
        enum:["beginner","intermediate","advanced"]
    },
    instructor: {
        type: String,
        default: "ZeroDown Mentor"
    }
}, {
    timestamps: true
});

export const Course = mongoose.model('Course', courseSchema);

