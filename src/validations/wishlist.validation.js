const Joi = require("joi")

const toggle = Joi.object({
    productId : Joi.string().required()
})
const wishlistValidation = {
    toggle
}

module.exports = wishlistValidation