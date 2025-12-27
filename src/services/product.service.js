const { Types } = require("mongoose")
const Product = require("../models/Product.model")
const { NotFound, AppError } = require("../utils/error.ustils")
const generateSlug = require("../utils/slug.utils")

const list = async (filter = {}) => {
    let page = filter.page || 1
    let limit = filter.limit || 10
    let skip = (page - 1) * limit
    const filedFilter = {}
    const sort = {}

    if (filter.search || filter.minPrice || filter.maxPrice || filter.alphabet) {
        if (filter.search) filedFilter.title = { $regex: filter.search, $options: 'i' }
        if (filter.minPrice) filedFilter.price = { $gte: filter.minPrice }
        if (filter.maxPrice) filedFilter.price = { $lte: filter.maxPrice }
    }

    if (filter.alphabet === "ASC") sort.title = 1
    if (filter.alphabet === "DESC") sort.title = -1

    const query = Product.find(filedFilter).sort(sort).skip(skip).limit(limit).populate('categories', "name slug").populate('images', "url")
    const total = await Product.countDocuments(filedFilter)
    if (filter.categories) {

        let arr = filter.categories.split(',').map(item => new Types.ObjectId(item))
        query.where('categories').in(arr)
    }

    const data = await query
    if (!data.length) throw new NotFound("Product is not fount")
    
    const pagination = {
        page,
        limit,
        totalProducts: total
    }
    return { data, pagination }
}
const create = async (params) => {
    if (!params.slug) {
        slug = generateSlug(params.title)
        params.slug = slug
    }

    if (params.discount) {
        const newPrice = params.discountType === "value" ? params.price - params.discount : (params.price - (params.price * params.discount) / 100).toFixed(1)
        params.discountedPrice = newPrice
    }
    const product = new Product(params)
    await product.save()
    return product
}
const update = (id, params) => {
    const product = Product.findById(id)
    if (!product) throw new NotFound("Product is not found")

    if (params.discount) {
        const newPrice = params.discountType === "value" ? params.price - params.discount : (params.price - (params.price * params.discount) / 100).toFixed(1)
        params.discountedPrice = newPrice
    }
    const updatedProduct = Product.findByIdAndUpdate(id, params, { new: true })
    return updatedProduct
}
const deleteProduct = async (id) => {
    const product = Product.findById(id)
    if (!product) throw new NotFound("Product is not found")
    await Product.findByIdAndDelete(id)
    return true
}

const productService = {
    list, create, update, deleteProduct
}

module.exports = productService