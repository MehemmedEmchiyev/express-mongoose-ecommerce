const productService = require("../services/product.service")

const list = async (req, res, next) => {
    try {
        const result = await productService.list(req.query)
        res.json(result)
    } catch (error) {
        console.log(error);
        next(error)
    }
}
const create = async (req, res, next) => {
    try {
        const product = await productService.create(req.body)
        res.status(201).json({ message: "Product created succesfully", product })
    } catch (error) {
        console.log(error);
        
        next(error)
    }
}
const update = async (req, res, next) => {
    try {
        const product = await productService.update(req.params.id, req.body)
        res.json({ message: "Product updated succesfully", product })
    } catch (error) {
        next(error)
    }
}
const deleteProduct = async (req, res, next) => {
    try {
        const product = await productService.deleteProduct(req.params.id)
        product && res.json({ message: "Product deleted succesfully" })
    } catch (error) {
        next(error)
    }
}


const productController = {
    list, create, update, deleteProduct
}

module.exports = productController