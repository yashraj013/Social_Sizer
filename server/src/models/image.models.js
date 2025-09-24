import mongoose from "mongoose";
const imageSchema = new mongoose.Schema({
    imageUrl: {
        type: String,
    },
    userId: { 
        type: mongoose.Schema.Types.ObjectId,
         ref: "User"
    },
    createdAt: {
        type: Date, default: Date.now
    },
    transformed: [
        { platform: String, url: String, width: Number, height: Number }
      ],
});

const imageModel = mongoose.model("image", imageSchema);