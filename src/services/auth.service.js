const User = require("../models/User.model")
const { AppError, ValidationError, NotFound } = require("../utils/error.ustils")
const bcrypt = require('bcrypt')
const { encodePayload } = require("../utils/jwt.utils")
const register = async (params) => {
    const existUser = await User.findOne({ email: params.email })
    if (existUser) throw new AppError("Email is already exist", 409)
    const password = await bcrypt.hash(params.password, 10)
    const userObject = {
        ...params,
        password
    }
    const user = new User(userObject)
    await user.save()
    const userData = user.toObject()
    delete userData.password
    return { message: "Register is succesfully", userData }
}
const login = async (params) => {
    const existUser = await User.findOne({ email: params.email }).lean()
    if (!existUser) throw new NotFound("Email or password is wrong")

    const checkPassword = await bcrypt.compare(params.password, existUser.password)
    if (!checkPassword) throw new ValidationError('Email or password is wrong')

    const token = encodePayload({ userId: existUser._id })
    const user = {
        ...existUser,
        password: undefined
    }
    return { token, user }
}
const authService = {
    register,
    login
}

module.exports = authService