const ImageModel = require("../models/Image.model")
const User = require("../models/User.model")
const { NotFound } = require("../utils/error.ustils")

const myProfile = async (id) => {
    const user = await User.findById(id).populate('avatar').lean()
    if (!user) throw new NotFound("User is not found")
    return {
        ...user,
        password: undefined
    }
}
const updateProfile = async (id, params) => {
    const existUser = await User.findById(id)

    if (!existUser) throw new NotFound("User is not found")
    if (params.avatar) {
        const image = await ImageModel.findById(params.avatar)
        if (!image) throw new NotFoundError("Image is not found");
        existUser.avatar = image._id
        delete params.avatar
    }
    for (let [key, value] of Object.entries(params)) { existUser[key] = value }
    await existUser.save()
    const user = existUser.toObject()
    delete user.password
    return user
}

const userService = {
    myProfile, updateProfile
}

module.exports = userService