const categoryService = require("../services/category.service")
const getCategory = async (req, res, next) => {
    const { id } = req.params
    try {
        const result = await categoryService.getCategory(id)
        res.json(result)
    } catch (error) {
        next(error)
    }
}
const list = async (_, res, next) => {
    try {
        const result = await categoryService.list()
        res.json(result)
    } catch (error) {
        next(error)
    }
}
const create = async (req, res, next) => {
    try {
        const result = await categoryService.create(req.body)
        res.status(201).json({ message: "Category created succesfully", result })
    } catch (error) {
        next(error)
    }
}
const update = async (req, res, next) => {
    const { id } = req.params
    const { body } = req
    try {
        const result = await categoryService.update(id, body)
        res.json({ message: "Category updated succesfully", result })
    } catch (error) {
        next(error)
    }
}
const deleteCategory = async (req, res, next) => {
    const { id } = req.params
    try {
        const result = await categoryService.deleteCategory(id)
        res.json({ message: "Category deleted succesfully", data: result })
    } catch (error) {
        next(error)
    }
}

const categoryController = {
    getCategory, list, create, update, deleteCategory
}

module.exports = categoryController