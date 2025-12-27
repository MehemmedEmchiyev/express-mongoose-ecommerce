const Joi = require("joi")
const list = Joi.object({
    categories: Joi.string().custom((value, helpers) => {
        let check = /^([0-9a-fA-F]{24})(,\s*[0-9a-fA-F]{24})*$/.test(value);
        if (!check) return helpers.message("Category ids are not valid");

        let categories = value.split(',').map((item) => item?.trim()).filter((item) => item)

        return categories
    }).message("Categories ids are not valid"),
    page: Joi.string().min(1).default(1),
    limit: Joi.string().min(1).default(1),
    search: Joi.string().trim(),
    minPrice: Joi.string().min(1),
    maxPrice: Joi.string().min(1),
    alphabet: Joi.string().valid('ASC', "DESC")
})
const create = Joi.object({
    title: Joi.string().min(3).max(30).required().trim(),
    description: Joi.string().min(3).required().trim(),
    slug: Joi.string().optional().trim().pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    images: Joi.array().items(Joi.string()).default([]),
    categories: Joi.array().items(Joi.string()).default([]),
    price: Joi.number().min(1).required(),
    discount: Joi.number().optional().min(0).default(0),
    discountType: Joi.string().valid("percentage", "value").default("percantage")
})

const productValidation = {
    list,
    create
}

module.exports = productValidation