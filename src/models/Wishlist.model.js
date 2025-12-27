const { Schema, model } = require('mongoose')

const wishlistSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "users",
        index: true
    },
    productId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Products"
    }
}, { timestamps: true })

wishlistSchema.index({ userId: 1, productId: 1 }, { unique: true })

const Wishlist = model('wishlist', wishlistSchema)
module.exports = Wishlist