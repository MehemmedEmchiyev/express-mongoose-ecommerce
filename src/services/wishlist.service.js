const Wishlist = require("../models/Wishlist.model")

const list = async (id) => {
    const list = await Wishlist.find({userId : id}).populate('productId' , "title description price discountedPrice")
    return list
}
const toggleWishItem = async (userId, productId) => {
    const exist = await Wishlist.findOne({
        $and: [
            { userId },
            { productId }
        ]
    })
    if (exist) {
        await Wishlist.deleteOne({ _id: exist._id })
        return { message: "Product removed wishlist" }
    }
    const item = new Wishlist({ userId, productId })
    await item.save()
    return { message: "Product added wishlist", item }
}
const wishlistService = {
    list,
    toggleWishItem
}

module.exports = wishlistService