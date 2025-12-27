const { Schema, model } = require("mongoose")

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
    },
    balance: {
        type: Number,
        default: 0,
    },
    fullName: {
        type: String,
    },
    phone: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "user",
        enum: ["user", "admin"]
    },
    avatar: {
        type: Schema.Types.ObjectId,
        ref: "images",
        default: null
    }
}, { timestamps: true })


const User = model("users", UserSchema)

module.exports = User
