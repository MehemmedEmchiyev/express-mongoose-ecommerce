const { Schema, model } = require('mongoose')

const productSchema = new Schema({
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
    slug: {
        type: String,
        required: true,
        trim: true
    },
    categories: {
        type: [Schema.Types.String],
        ref: "Category",
        default: [],
        required: true
    },
    images: {
        type: [Schema.Types.ObjectId],
        ref: "images",
        default: []
    },
    price: {
        type: Number,
        required: true,
    },
    discount: {
        type: Number,
        default: 0
    },
    discountedPrice: {
        type: Number,
        default: 0
    },
    discountType: {
        type: String,
        enum: ["value", "percantage"],
        default: "percantage"
    }
}, { timestamps: true })

const Product = model("Products", productSchema)

module.exports = Product