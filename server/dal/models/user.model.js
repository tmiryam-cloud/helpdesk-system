import mongoose from "mongoose";
import { ROLES } from "../../common/constants.js";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, unique: true, trim: true, required: true, lowercase: true },
        password: { type: String, select: false, required: true },
        role: { type: String, enum: Object.values(ROLES), default: ROLES.EMPLOYEE },
        phone: { type:String,trim: true },
        avatar: {type:String},
        isActive: { type: Boolean, default: true }
    },
    { timestamps: true }
);

export default mongoose.model("User", userSchema);