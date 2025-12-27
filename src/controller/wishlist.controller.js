const wishlistService = require("../services/wishlist.service")

const list = async (req , res , next) => {
    try {
        const id = req.user._id
        const list = await wishlistService.list(id)
        res.json(list)
    } catch (error) {
        console.log(error)
        next(error)
    }
}
const toggleWishItem = async (req, res, next) => {
    try {
        const id = req.user._id
        const { productId } = req.body
        const item = await wishlistService.toggleWishItem(id, productId)
        res.json(item)
    } catch (error) {
        next(error)
    }
}
const wishlistController = {
    list,
    toggleWishItem
}

module.exports = wishlistController