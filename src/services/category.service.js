const Category = require("../models/Category.model")
const { NotFound } = require("../utils/error.ustils")
const subCategories = (list, category) => {
    const children = list?.filter((item) => item.parentId?.toString() == category._id?.toString()).map((item) => subCategories(list, item))
    return {
        ...category,
        children: children.length > 0 ? children : undefined
    }
}
const list = async () => {
    let list = await Category.find().lean()
    let categories = list.filter((item) => !item.parentId).map((item) => subCategories(list, item))
    return categories
}
const getCategory = async (id) => {
    const existCategory = await Category.findById(id).lean()
    let list = await Category.find().lean()
    if (!existCategory) throw new NotFound("Category is not found")
    const category = subCategories(list, existCategory)
    return category
}
const create = async (params) => {
    let category = new Category(params)
    await category.save()
    return category
}
const update = async (id, params) => {
    const category = await Category.findByIdAndUpdate(id, params, { new: true })
    if (!category) throw new NotFoundError();
    return category
}
const deleteCategory = async (id) => {
    const existCategory = await getCategory(id)
    if (!existCategory) throw new NotFoundError("Category is not found");
    let childrens = simplyfCategory(existCategory)
    childrens?.push({ ...existCategory, children: undefined })
    const ids = childrens?.map(item => item._id)
    // for (const id of ids) {
    //     await Category.deleteOne({ _id: id })
    // }
    await Category.deleteMany({ _id: { $in: ids } })
    return childrens
}

const simplyfCategory = (category) => {
    const result = (category?.children || []).reduce((prev, item) => {
        let children = simplyfCategory(item)
        delete item.children
        prev = [...prev, item, ...children]
        return prev
    }, [])
    return result
}

const categoryService = {
    getCategory, list, create, update, deleteCategory
}
module.exports = categoryService