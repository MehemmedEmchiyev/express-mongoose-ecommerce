const { Router } = require("express")
const wishlistController = require("../controller/wishlist.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const validationMiddleware = require("../middlewares/validation.middleware")
const wishlistValidation = require("../validations/wishlist.validation")

const wishlistRouter = Router()

wishlistRouter.get('/',authMiddleware, wishlistController.list)
wishlistRouter.post('/', authMiddleware, validationMiddleware(wishlistValidation.toggle), wishlistController.toggleWishItem)

module.exports = wishlistRouter